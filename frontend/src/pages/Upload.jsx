import React, { useState, useEffect } from "react";
import axios from "axios";
import diseaseDetails from "../data/diseaseDetails";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState(null);
  const [lang, setLang] = useState("en");
  const [voiceOn, setVoiceOn] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🎤 Voice
  useEffect(() => {
    if (!result || !voiceOn) return;

    const text = result.healthy
      ? result.about
      : `${result.name}. ${result.about}. Treatment: ${result.treatment}. Prevention: ${result.prevention}`;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang =
      lang === "hi" ? "hi-IN" : lang === "mr" ? "mr-IN" : "en-IN";

    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  }, [result, lang, voiceOn]);

  const submitImage = async () => {
    if (!file) {
      alert("Please upload a clear leaf image");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const form = new FormData();
      form.append("file", file);

      const res = await axios.post("http://127.0.0.1:5000/predict", form);
      const key = res.data.prediction;

      let disease;

      if (key.toLowerCase().includes("healthy")) {
        disease = diseaseDetails.healthy[lang];
      } else if (diseaseDetails[key]?.[lang]) {
        disease = diseaseDetails[key][lang];
      } else {
        disease = {
          name: key.replace(/___/g, " – ").replace(/_/g, " "),
          about:
            "A plant disease has been detected. Detailed information is not available yet.",
          treatment:
            "Please consult your nearest Krushi Seva Kendra or Agriculture Officer.",
          prevention:
            "Remove infected leaves and avoid spreading the disease.",
          healthy: false,
          govLink: "https://icar.org.in",
        };
      }

      setResult(disease);
    } catch (err) {
      alert("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <div className="flex justify-between mb-4">
        <div className="space-x-2">
          <button onClick={() => setLang("en")}>EN</button>
          <button onClick={() => setLang("hi")}>HI</button>
          <button onClick={() => setLang("mr")}>MR</button>
        </div>

        <button
          onClick={() => setVoiceOn(!voiceOn)}
          className={`px-3 py-1 rounded ${
            voiceOn ? "bg-green-600 text-white" : "bg-gray-300"
          }`}
        >
          🔊 Voice {voiceOn ? "ON" : "OFF"}
        </button>
      </div>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          setFile(e.target.files[0]);
          setPreview(URL.createObjectURL(e.target.files[0]));
        }}
      />

      {preview && (
        <img
          src={preview}
          alt="Leaf"
          className="w-64 mt-4 rounded border"
        />
      )}

      <button
        onClick={submitImage}
        className="mt-4 bg-green-700 text-white px-6 py-2 rounded"
      >
        🌿 Detect Leaf Disease
      </button>

      {loading && (
        <p className="mt-4 text-blue-600">
          Analyzing leaf… please wait
        </p>
      )}

      {result && (
        <div className="mt-6 bg-slate-100 p-5 rounded">
          <h2 className="text-2xl font-bold text-green-800">
            {result.name}
          </h2>

          <p className="mt-3">
            <b>About:</b> {result.about}
          </p>

          {!result.healthy && (
            <>
              <p className="mt-3">
                <b>Treatment:</b> {result.treatment}
              </p>
              <p className="mt-3">
                <b>Prevention:</b> {result.prevention}
              </p>
            </>
          )}

          {result.govLink && (
            <a
              href={result.govLink}
              target="_blank"
              className="block mt-4 text-blue-700 underline"
            >
              Government Advisory
            </a>
          )}
        </div>
      )}
    </div>
  );
}
