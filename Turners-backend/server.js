require("dotenv").config();
const express = require("express");
const multer = require("multer"); // multer is for file uploads to server, allowing images to be sent to backend

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 4 * 1024 * 1024 }, // 4 MB limit
});

const {
  CV_PREDICTION_ENDPOINT,
  CV_PREDICTION_KEY,
  CV_PROJECT_ID,
  CV_PUBLISHED_NAME,
} = process.env;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/bmp"];
const MIN_CONFIDENCE = 0.5;

console.log("Config loaded:", {
  endpoint: !!CV_PREDICTION_ENDPOINT,
  key: !!CV_PREDICTION_KEY,
  project: !!CV_PROJECT_ID,
  published: !!CV_PUBLISHED_NAME,
});
//call Custom Vision API on /predict
app.post("/predict", upload.single("image"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No image was uploaded." });
  }
  if (!ALLOWED_TYPES.includes(req.file.mimetype)) {
    return res
      .status(400)
      .json({ error: "Please upload a JPG, PNG or BMP image." });
  }

  const base = CV_PREDICTION_ENDPOINT.replace(/\/$/, "");
  const url = `${base}/customvision/v3.0/Prediction/${CV_PROJECT_ID}/classify/iterations/${CV_PUBLISHED_NAME}/image`;

  try {
    const response = await fetch(url, {
      //call Custom Vision API
      method: "POST",
      headers: {
        "Prediction-Key": CV_PREDICTION_KEY,
        "Content-Type": "application/octet-stream",
      },
      body: req.file.buffer, // the raw image bytes
    });

    if (!response.ok) {
      console.error(
        "Custom Vision error:",
        response.status,
        await response.text(),
      );
      return res
        .status(502)
        .json({ error: "The recognition service is unavailable. Try again." });
    }

    const data = await response.json();
    if (!data.predictions || data.predictions.length === 0) {
      return res.status(502).json({ error: "No prediction returned." });
    }

    // Pick the tag with the highest probability
    const best = data.predictions.reduce((a, b) =>
      b.probability > a.probability ? b : a,
    );

    if (best.probability < MIN_CONFIDENCE) {
      return res.json({
        vehicle_type: "Unable to determine",
        confidence: best.probability,
      });
    }
    res.json({
      vehicle_type: best.tagName,
      confidence: Math.round(best.probability * 100) / 100,
    });
  } catch (err) {
    console.error(err);
    res
      .status(502)
      .json({ error: "The recognition service is unavailable. Try again." });
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));
