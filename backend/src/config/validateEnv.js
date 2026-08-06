const requiredEnv = [

  "PORT",

  "MONGODB_URI",

  "JWT_SECRET",

  "GOOGLE_AI_API_KEY",

  "GOOGLE_AI_MODEL",

  "CLOUDINARY_CLOUD_NAME",

  "CLOUDINARY_API_KEY",

  "CLOUDINARY_API_SECRET",

];

const validateEnv = () => {

  const missing = requiredEnv.filter(
    (key) => !process.env[key]
  );

  if (missing.length > 0) {

    console.error("\n======================================");
    console.error("Missing Environment Variables");
    console.error("======================================");

    missing.forEach((item) => {

      console.error(item);

    });

    console.error("======================================\n");

    process.exit(1);

  }

};

export default validateEnv;