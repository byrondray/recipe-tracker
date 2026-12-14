// Client-safe image upload constants. Kept separate from s3.ts, which pulls
// in the S3 client and database, so client components can import these
// without bundling server-only modules.
export const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/webp',
  'image/jpg',
];

export const MAX_IMAGE_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
