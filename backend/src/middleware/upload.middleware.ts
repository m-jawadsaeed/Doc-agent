import fs from "node:fs";

import path from "node:path";

import multer from "multer";

const uploadDirectory = path.resolve("temp/uploads");

if (!fs.existsSync(uploadDirectory)) {
  fs.mkdirSync(uploadDirectory, {
    recursive: true,
  });
}

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => {
    callback(null, uploadDirectory);
  },

  filename: (_req, file, callback) => {
    const safeName = file.originalname.replace(/\s+/g, "-");

    callback(null, `${Date.now()}-${safeName}`);
  },
});

export const upload = multer({
  storage,

  limits: {
    fileSize: 20 * 1024 * 1024,
  },

  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== "application/pdf") {
      callback(new Error("Only PDF files allowed"));

      return;
    }

    callback(null, true);
  },
});
