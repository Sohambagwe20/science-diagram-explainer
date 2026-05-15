export const uploadToCloudinary = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  // REPLACE 'YOUR_PRESET_NAME' with your actual preset when running locally
  formData.append('upload_preset', 'YOUR_PRESET_NAME'); 

  // REPLACE 'YOUR_CLOUD_NAME' with your actual cloud name when running locally
  const response = await fetch(`https://api.cloudinary.com/v1_1/YOUR_CLOUD_NAME/image/upload`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  return data.secure_url;
};