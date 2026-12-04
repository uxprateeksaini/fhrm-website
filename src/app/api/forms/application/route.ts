import { FieldValue } from 'firebase-admin/firestore';
import { bucket, db } from '@/lib/firebase-admin';
import { GENERAL_APPLICATION, TRAP_FIELD } from '@/lib/forms-shared';
import { getOpenJobs } from '@/lib/jobs';
import {
  FormError,
  checkRate,
  email,
  experience,
  field,
  name,
  noticePeriod,
  oneOf,
  phone,
  resume,
  visitorIp,
} from '@/lib/submissions';

// Careers application with a resume. The resume is stored first, then the application;
// saving the application triggers onApplicationCreated, which emails HR with the resume attached.
export async function POST(request: Request) {
  try {
    if (Number(request.headers.get('content-length') ?? 0) > 6 * 1024 * 1024) {
      throw new FormError('The resume must be smaller than 5 MB.', 413);
    }
    const fd = await request.formData();
    if (field(fd, TRAP_FIELD, 'website', 500)) return Response.json({ ok: true });

    const jobs = await getOpenJobs();
    const application = {
      fullName: name(fd, 'full-name', 'your full name', 80),
      email: email(fd, 'email'),
      phone: phone(fd, 'mobile', true),
      city: name(fd, 'city', 'city', 60),
      position: oneOf(fd, 'position', 'a position', [...jobs.map((j) => j.title), GENERAL_APPLICATION]),
      qualification: field(fd, 'qualification', 'your qualification', 100, true),
      totalExperience: experience(fd, 'total-experience', 'Total experience', true),
      relevantExperience: experience(fd, 'relevant-experience', 'Relevant experience', false),
      employer: field(fd, 'employer', 'Current employer', 100),
      noticePeriod: noticePeriod(fd, 'notice'),
      message: field(fd, 'additional', 'Additional information', 1000),
      consent: fd.get('privacy') === 'on',
      retentionConsent: fd.get('retention') === 'on',
    };
    if (!application.consent) throw new FormError('Please accept the privacy notice to continue.');
    const file = await resume(fd);

    await checkRate('application', visitorIp(request.headers));

    const ref = db.collection('applications').doc();
    const resumePath = `resumes/${ref.id}/${file.safeName}`;
    const stored = bucket().file(resumePath);
    await stored.save(file.bytes, { contentType: file.contentType, resumable: false });
    try {
      await ref.create({
        ...application,
        resumePath,
        resumeName: file.safeName,
        status: 'new',
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch (err) {
      await stored.delete({ ignoreNotFound: true }); // no resume without its application
      throw err;
    }
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof FormError) return Response.json({ error: err.message }, { status: err.status });
    console.error('Application could not be saved:', err);
    return Response.json({ error: 'Something went wrong on our side.' }, { status: 500 });
  }
}
