import { Request } from "express";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import multer from "multer";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME!,
  api_key: process.env.CLOUDINARY_API_KEY!,
  api_secret: process.env.CLOUDINARY_API_SECRET!,
});


const storage = new CloudinaryStorage({
  cloudinary,
  params: async (
    req: Request,
    file: Express.Multer.File
  ): Promise<{
    folder: string;
    format: string;
    public_id: string;
  }> => {
    return {
      folder: "jobportal_resumes", 
      format: "pdf", 
      public_id: `${Date.now()}-${file.originalname}`,
    };
  },
});


export const uploadResume = multer({ storage }).single("resume");
