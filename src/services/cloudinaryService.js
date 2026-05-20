import axios from 'axios';

const cloudinaryConfig = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME,
  apiKey: import.meta.env.VITE_CLOUDINARY_API_KEY
};

// Upload image to Cloudinary
export const uploadImage = async (file, onProgress) => {
  try {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'bulk_messaging');
    formData.append('cloud_name', cloudinaryConfig.cloudName);

    const response = await axios.post(
      `https://api.cloudinary.com/v1_1/${cloudinaryConfig.cloudName}/image/upload`,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        onUploadProgress: (progressEvent) => {
          if (onProgress) {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            onProgress(percentCompleted);
          }
        }
      }
    );

    return {
      success: true,
      url: response.data.secure_url,
      publicId: response.data.public_id,
      data: response.data
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Delete image from Cloudinary
export const deleteImage = async (publicId) => {
  try {
    // Note: This requires a backend endpoint for security
    // Direct deletion from frontend is not recommended
    return { success: false, error: 'Use backend API for deletions' };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get optimized image URL
export const getOptimizedImageUrl = (publicId, options = {}) => {
  const {
    width = 'auto',
    height = 'auto',
    quality = 'auto',
    fetch_format = 'auto'
  } = options;

  return `https://res.cloudinary.com/${cloudinaryConfig.cloudName}/image/fetch/w_${width},h_${height},q_${quality},f_${fetch_format}/${publicId}`;
};
