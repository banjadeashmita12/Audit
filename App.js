import React, { useState } from "react";
import Tesseract from "tesseract.js";
import "./App.css";

function App() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [extractedText, setExtractedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleImageChange = (e) => {
    setSelectedImage(e.target.files[0]);
    setExtractedText("");
  };

  const handleExtractText = () => {
    if (!selectedImage) return alert("Please upload an image first!");
    setLoading(true);

    Tesseract.recognize(
      selectedImage,
      "eng",
      { logger: (m) => console.log(m) }
    )
      .then(({ data: { text } }) => {
        setExtractedText(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  };

  return (
    <div className="App">
      <h1>Audit Software - Photo Text Extraction</h1>
      
      <div className="upload-section">
        <input type="file" accept="image/*" onChange={handleImageChange} />
        {selectedImage && <img src={URL.createObjectURL(selectedImage)} alt="Preview" className="preview" />}
        <button onClick={handleExtractText}>Extract Text</button>
      </div>

      {loading && <p>Extracting text... Please wait.</p>}

      {extractedText && (
        <div className="result">
          <h2>Extracted Information:</h2>
          <textarea value={extractedText} readOnly rows={10}></textarea>
        </div>
      )}
    </div>
  );
}

export default App;
