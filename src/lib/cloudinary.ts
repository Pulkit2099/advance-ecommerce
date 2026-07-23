import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export { cloudinary };

export async function uploadImage(file: File): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const result = await new Promise<{ secure_url: string }>((resolve, reject) => {
    cloudinary.uploader
      .upload_stream({ folder: "ecommerce" }, (error, result) => {
        if (error) reject(error);
        else resolve(result as { secure_url: string });
      })
      .end(buffer);
  });
  return result.secure_url;
}

export async function deleteImage(url: string): Promise<void> {
  const parts = url.split("/");
  const folderAndFile = parts.slice(parts.indexOf("upload") + 1).join("/");
  const publicId = folderAndFile.replace(/\.[^/.]+$/, "");
  await cloudinary.uploader.destroy(publicId);
}
