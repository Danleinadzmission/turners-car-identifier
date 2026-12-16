# Turners Car Identifier

Upload a photo of a vehicle and get its type back, using a custom image-recognition model trained in Microsoft Azure AI Custom Vision. Built for Turners Cars as part of Mission Ready, 2026.

## Features

- Upload a JPG, PNG or BMP photo (up to 4 MB) and see a preview straight away
- The Express back end sends the image to an Azure Custom Vision prediction endpoint and returns the most likely vehicle type with a confidence score
- Shows "Unable to determine" when the model is less than 50% confident
- Clear error messages for missing files, wrong file types and an unavailable recognition service
- Turners-branded React front end

## Tech stack

- **Front end:** React 19, Vite
- **Back end:** Node.js, Express 5, Multer (image uploads), dotenv
- **AI:** Microsoft Azure AI Custom Vision (image classification)
- **Tooling:** Oxlint

## Getting started

You need Node.js and an Azure Custom Vision project with a published iteration.

```bash
git clone https://github.com/Danleinadzmission/turners-car-identifier.git
cd turners-car-identifier
```

**Back end** (runs on http://localhost:3000)

```bash
cd Turners-backend
npm install
```

Create `Turners-backend/.env` with your Custom Vision details:

```
CV_PREDICTION_ENDPOINT=
CV_PREDICTION_KEY=
CV_PROJECT_ID=
CV_PUBLISHED_NAME=
```

Then start it:

```bash
node server.js
```

**Front end** (in a second terminal, runs on http://localhost:5173)

```bash
cd turners-react
npm install
npm run dev
```

Vite forwards `/predict` requests to the back end on port 3000.

## Usage

Open http://localhost:5173, choose a photo of a vehicle, and the predicted type and confidence appear in the right-hand panel.

![Screenshot of the car identifier](docs/screenshot.png)
<!-- TODO: add a screenshot at docs/screenshot.png -->

## My role

- Trained the image-recognition model in Azure AI Custom Vision
- Built the React front end
