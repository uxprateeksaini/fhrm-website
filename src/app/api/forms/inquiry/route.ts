import { FieldValue } from 'firebase-admin/firestore';
import { db } from '@/lib/firebase-admin';
import { INQUIRY_TOPICS, TRAP_FIELD } from '@/lib/forms-shared';
import { FormError, checkRate, email, field, name, oneOf, phone, visitorIp } from '@/lib/submissions';

// Contact form. Saving it triggers onInquiryCreated, which emails the corporate inbox.
export async function POST(request: Request) {
  // TEMPORARY (to be removed): shows which headers carry the visitor's address on App Hosting.
  // Logs only requests that ask for it, so ordinary visitors are never logged.
  if (request.headers.get('x-fhrm-ip-check') === '1') {
    console.log('FHRM-IP-CHECK', JSON.stringify([...request.headers].filter(([k]) => /forwarded|ip|client|via/i.test(k))));
  }
  try {
    if (Number(request.headers.get('content-length') ?? 0) > 64 * 1024) throw new FormError('This message is too large.', 413);
    const fd = await request.formData();
    // A filled hidden field means a bot: answer as if it worked, save nothing
    if (field(fd, TRAP_FIELD, 'website', 500)) return Response.json({ ok: true });

    const inquiry = {
      name: name(fd, 'name', 'your name', 80),
      email: email(fd, 'c-email'),
      phone: phone(fd, 'telephone', false),
      company: field(fd, 'company', 'Company', 100),
      topic: oneOf(fd, 'topic', 'a topic', INQUIRY_TOPICS),
      message: field(fd, 'inquiry', 'your message', 1000, true),
    };
    if (inquiry.message.length < 10) throw new FormError('Please write at least 10 characters.');

    await checkRate('inquiry', visitorIp(request.headers));
    await db.collection('inquiries').add({ ...inquiry, status: 'new', createdAt: FieldValue.serverTimestamp() });
    return Response.json({ ok: true });
  } catch (err) {
    if (err instanceof FormError) return Response.json({ error: err.message }, { status: err.status });
    console.error('Enquiry could not be saved:', err);
    return Response.json({ error: 'Something went wrong on our side.' }, { status: 500 });
  }
}
