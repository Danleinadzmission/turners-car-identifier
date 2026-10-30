import { useState, useEffect } from "react";

// Header with logo and login links
function Header() {
  return (
    <>
      <header className="header">
        <div className="logo">
          <img src="https://content.tgstatic.co.nz/webassets/contentassets/3e15c8546917474ca0a150b18e9fd64e/turnerscars_logo_1line_horz_true-rgb-desktop.png" />
        </div>
        <nav className="nav">
          &#128100; <a href="#">Login</a> <em>OR</em> <a href="#">Register</a>
        </nav>
      </header>
      <div className="band" />
    </>
  );
}

// Left panel: choose a file and see a preview
function UploadPanel({ onSelect, previewUrl }) {
  return (
    <section className="panel">
      <input
        type="file"
        className="file-input"
        accept="image/jpeg,image/png,image/bmp"
        onChange={(e) => onSelect(e.target.files[0])} //onChange handler for file input selection
      />
      {previewUrl && (
        <img
          className="preview"
          src={previewUrl}
          alt="Preview of the uploaded car"
        />
      )}
    </section>
  );
}

// Right panel: shows loading, error or the predicted type
function ResultPanel({ status, result, error }) {
  return (
    <section className="panel" aria-live="polite">
      <h2>Your vehicle type is:</h2>
      {status === "loading" && (
        <div className="result muted">Analysing image...</div>
      )}
      {status === "error" && <div className="result error">{error}</div>}
      {status === "done" && (
        <>
          <div className="result">{result.vehicle_type}</div>
          <div className="confidence">
            Confidence: {Math.round(result.confidence * 100)}%
          </div>
        </>
      )}
    </section>
  );
}

export default function App() {
  const [previewUrl, setPreviewUrl] = useState(null);
  const [status, setStatus] = useState("idle"); // idle | loading | done | error
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Free the temporary preview URL when it changes
  useEffect(() => {
    return () => previewUrl && URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  async function handleSelect(file) {
    if (!file) return;
    setPreviewUrl(URL.createObjectURL(file));
    setStatus("loading");

    // Send the image to the Flask back end as form data
    const form = new FormData();
    form.append("image", file);

    try {
      //send image to backend
      const res = await fetch("/predict", { method: "POST", body: form });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setStatus("error");
        return;
      }
      setResult(data); //set result from backend
      setStatus("done"); //done successfully
    } catch {
      setError("Could not reach the server. Try again.");
      setStatus("error");
    }
  }

  return (
    <>
      <Header />
      <main className="main">
        <UploadPanel onSelect={handleSelect} previewUrl={previewUrl} />
        <ResultPanel status={status} result={result} error={error} />
      </main>
    </>
  );
}
