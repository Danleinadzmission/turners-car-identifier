# TURNERS Image Prediction App

A web app where you upload an image (JPG, PNG or BMP) and get a prediction back from a model trained with **Azure Custom Vision**.

<!-- Add a screenshot here, e.g. ![App screenshot](screenshot.png) -->

## Table of Contents

- [About The Project](#about-the-project)
- [Built With](#built-with)
- [Getting Started](#getting-started)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)
- [Acknowledgments](#acknowledgments)

## About The Project

This project has three parts that work together:

1. **React frontend** where the user picks an image and sees the result.
2. **Express backend** that receives the image, checks it, and forwards it to Azure.
3. **Azure Custom Vision** (cloud service) that runs the trained model and returns the prediction.

The backend sits in the middle so the Azure prediction key stays private and is never exposed in the browser.

### How it works

```
React (port 5173)  --POST /predict-->  Express (port 3000)  --Azure URL-->  Azure Custom Vision
        ^                                                                           |
        +------------------------------ prediction result --------------------------+
```

1. The user picks an image in the browser.
2. React sends it to `/predict` as `FormData`. During development, the Vite proxy forwards this request to the backend on port 3000.
3. The backend checks that a file was uploaded and that it is a JPG, PNG or BMP.
4. The backend sends the image to Azure Custom Vision along with the secret prediction key.
5. Azure returns the prediction, the backend passes it back, and React displays it.

### Built With

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Express](https://expressjs.com/)
- [Multer](https://github.com/expressjs/multer) (file uploads)
- [Azure Custom Vision](https://azure.microsoft.com/products/ai-services/ai-custom-vision)

## Getting Started

To get a local copy up and running, follow these steps.

### Prerequisites

- Node.js (v18 or later recommended) and npm

  ```
  npm install npm@latest -g
  ```

- An Azure account with a **trained and published** Custom Vision model

### Installation

1. Get your Custom Vision details from the [Custom Vision portal](https://www.customvision.ai/): the prediction endpoint, prediction key, project ID and published iteration name.
2. Clone the repo

   ```
   git clone https://github.com/github_username/repo_name.git
   ```

3. Install NPM packages (run this in both the frontend and backend folders if they are separate)

   ```
   npm install
   ```

4. Create a `.env` file in the backend folder and add your Azure details

   ```
   CV_PREDICTION_ENDPOINT=https://your-resource.cognitiveservices.azure.com
   CV_PREDICTION_KEY=your_prediction_key
   CV_PROJECT_ID=your_project_id
   CV_PUBLISHED_NAME=your_published_iteration_name
   ```

   > Never commit your `.env` file. Make sure it is listed in `.gitignore`.

5. Change git remote url to avoid accidental pushes to the base project

   ```
   git remote set-url origin github_username/repo_name
   git remote -v # confirm the changes
   ```

## Usage

1. Start the backend (runs on `http://127.0.0.1:3000`)

   ```
   npm start
   ```

2. In a second terminal, start the frontend (runs on `http://localhost:5173`)

   ```
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser.
4. Choose a JPG, PNG or BMP image and submit it to see the prediction.

**Note:** the Vite dev server proxies requests to `/predict` to the backend (see `vite.config.js`). This only works in development (`npm run dev`). For production you will need a reverse proxy or a configurable API base URL.

### Error messages

| Message                                | Meaning                                         |
| -------------------------------------- | ----------------------------------------------- |
| No image was uploaded.                 | The request reached the backend without a file. |
| Please upload a JPG, PNG or BMP image. | The file type is not allowed.                   |
| Could not reach the server. Try again. | The backend is not running or is unreachable.   |

## Project Structure

```
.
├── frontend/              # React app (Vite)
│   ├── src/
│   │   └── ...            # UploadPanel and other components
│   └── vite.config.js     # Dev proxy: /predict -> http://127.0.0.1:3000
├── backend/               # Express server
│   ├── server.js          # POST /predict route
│   └── .env               # Azure settings (not committed)
└── README.md
```

## Roadmap

- [ ]
- [ ]
- [ ]
- [ ]
- [ ]

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are greatly appreciated.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement". Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b `)
3. Commit your Changes (`git commit -m 'Add `)
4. Push to the Branch (`git push origin `)
5. Open a Pull Request

## License

Distributed under the Unlicense License. See `LICENSE.txt` for more information.

## Contact

## Acknowledgments

- [Best-README-Template](https://github.com/othneildrew/Best-README-Template)
- [Azure Custom Vision documentation](https://learn.microsoft.com/azure/ai-services/custom-vision-service/)
- [Vite server proxy docs](https://vitejs.dev/config/server-options.html#server-proxy)
- [Multer](https://github.com/expressjs/multer)
