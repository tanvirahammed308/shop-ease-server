
import cloudinary from "../config/cloudinary.js";

export const uploadToCloudinary = (fileBuffer, folder) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder },
      (error, result) => {
        if (error) {
          console.log("Cloudinary upload error:", error); 
          reject(error);
        } else {
          resolve(result.secure_url); 
        }
      }
    );
    stream.end(fileBuffer);
  });
};
