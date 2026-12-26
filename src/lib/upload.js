import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export async function processUploadedFile(file, folder = 'smartwaste') {
  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  const mimeType = file.type || 'image/jpeg';
  const base64Data = buffer.toString('base64');
  const dataUri = `data:${mimeType};base64,${base64Data}`;

  let url = dataUri;

  if (process.env.CLOUDINARY_CLOUD_NAME && process.env.CLOUDINARY_CLOUD_NAME !== 'mock') {
    try {
      const result = await cloudinary.uploader.upload(dataUri, { folder });
      url = result.secure_url;
    } catch (err) {
      console.error('Cloudinary upload failed, falling back to data URI', err);
    }
  }

  return {
    url,
    buffer,
    base64Data,
    mimeType,
  };
}
