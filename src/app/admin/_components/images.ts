'use client';

import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { storage } from '@/lib/firebase-client';
import type { Photo } from '@/lib/content-shared';

export const IMAGE_ACCEPT = 'image/jpeg,image/png,image/webp';
const MAX_INPUT_MB = 15;

type Fit = { width: number; height: number; crop: boolean };
// Leader photos: 4:5 portrait, cropped from the centre-top (faces sit high).
export const LEADER_FIT: Fit = { width: 720, height: 900, crop: true };
// Gallery tiles: keep the whole photo, longest side 1280px (the layout crops with object-fit).
export const GALLERY_FIT: Fit = { width: 1280, height: 1280, crop: false };

// Resize and convert in the browser, so the website only ever serves small WebP files
async function toWebp(file: File, fit: Fit): Promise<{ blob: Blob; width: number; height: number }> {
  if (!IMAGE_ACCEPT.split(',').includes(file.type)) throw new Error('Choose a JPG, PNG or WebP image.');
  if (file.size > MAX_INPUT_MB * 1048576) throw new Error(`The image is larger than ${MAX_INPUT_MB} MB.`);
  const img = await createImageBitmap(file);

  let sx = 0,
    sy = 0,
    sw = img.width,
    sh = img.height,
    width: number,
    height: number;
  if (fit.crop) {
    const target = fit.width / fit.height;
    if (sw / sh > target) {
      sw = Math.round(sh * target);
      sx = Math.round((img.width - sw) / 2);
    } else {
      sh = Math.round(sw / target);
      sy = Math.round((img.height - sh) * 0.2); // keep the top of a portrait
    }
    const scale = Math.min(1, fit.width / sw);
    width = Math.round(sw * scale);
    height = Math.round(sh * scale);
  } else {
    const scale = Math.min(1, fit.width / sw, fit.height / sh);
    width = Math.round(sw * scale);
    height = Math.round(sh * scale);
  }

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
  img.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.82));
  if (!blob) throw new Error('This browser could not process the image.');
  return { blob, width, height };
}

// Uploads to public/<folder>/… (readable by everyone; only admin/editor may write)
export async function uploadImage(file: File, folder: string, fit: Fit): Promise<Photo> {
  const { blob, width, height } = await toWebp(file, fit);
  const path = `public/${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
  const r = ref(storage, path);
  await uploadBytes(r, blob, { contentType: 'image/webp', cacheControl: 'public, max-age=31536000, immutable' });
  return { src: await getDownloadURL(r), path, width, height };
}

// Removes an uploaded image; images bundled with the site (no path) are left alone
export async function removeImage(path?: string | null) {
  if (!path || !path.startsWith('public/')) return;
  await deleteObject(ref(storage, path)).catch((err) => {
    if (err?.code !== 'storage/object-not-found') throw err;
  });
}

export const errorMessage = (err: unknown, fallback = 'Please try again.') => {
  const m = (err as { message?: string })?.message;
  return m && !/^Firebase|storage\//.test(m) ? m : fallback;
};
