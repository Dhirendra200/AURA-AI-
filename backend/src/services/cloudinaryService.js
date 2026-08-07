import cloudinary from "../config/cloudinary.js";

// ==========================================
// Upload Image
// ==========================================

export const uploadToCloudinary = (
  buffer,
  folder,
) => {
  return new Promise((resolve, reject) => {
    const stream =
      cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: "image",
        },
        (error, result) => {
          if (error) {
            return reject(error);
          }

          resolve(result);
        },
      );

    stream.end(buffer);
  });
};

// ==========================================
// Delete Image
// ==========================================

export const deleteFromCloudinary =
  async (publicId) => {
    return cloudinary.uploader.destroy(
      publicId,
    );
  };

export default uploadToCloudinary;