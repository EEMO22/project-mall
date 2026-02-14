import { v2 as cloudinary } from "cloudinary";

const cloudinaryConfig: {
  cloud_name?: string;
  api_key?: string;
  api_secret?: string;
} = {};

if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinaryConfig.cloud_name = process.env.CLOUDINARY_CLOUD_NAME;
}

if (process.env.CLOUDINARY_API_KEY) {
  cloudinaryConfig.api_key = process.env.CLOUDINARY_API_KEY;
}

if (process.env.CLOUDINARY_API_SECRET) {
  cloudinaryConfig.api_secret = process.env.CLOUDINARY_API_SECRET;
}

cloudinary.config(cloudinaryConfig);

export async function uploadProductImage(base64DataUrl: string) {
  // Isolating upload logic here keeps Route Handlers focused on auth and validation.
  const result = await cloudinary.uploader.upload(base64DataUrl, {
    folder: "project-mall/products",
    resource_type: "image"
  });

  return {
    url: result.secure_url,
    publicId: result.public_id
  };
}
