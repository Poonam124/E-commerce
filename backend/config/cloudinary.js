// import { v2 as cloudinary } from "cloudinary";
// import dotenv from "dotenv";

// dotenv.config();

// const connectCloudinary = async () => {
//     cloudinary.config({
//         cloud_name: process.env.CLOUDINARY_NAME,
//         api_key: process.env.CLOUDINARY_API_KEY,
//         api_secret: process.env.CLOUDINARY_SECRET_KEY,
//     });

//     console.log("Cloudinary configured:", cloudinary.config().cloud_name);
// };

// export default connectCloudinary;

import { v2 as cloudinary } from "cloudinary";

const connectCloudinary = () => {
  const cloud_name = process.env.CLOUDINARY_NAME;
  const api_key = process.env.CLOUDINARY_API_KEY;
  const api_secret =
    process.env.CLOUDINARY_SECRET_KEY || process.env.CLOUDINARY_SECRET_KEY;

  if (!cloud_name || !api_key || !api_secret) {
    console.error("❌ Cloudinary env missing");
    return;
  }

  cloudinary.config({ cloud_name, api_key, api_secret, secure: true });
  console.log("✅ Cloudinary configured");
};

export default connectCloudinary;