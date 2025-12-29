import React, { useState } from "react";
import axios from "axios";

export default function CropRecommend() {
  const [form, setForm] = useState({
    N: "", P: "", K: "",
    temperature: "", humidity: "",
    ph: "", rainfall: ""
  });
  const [result, setResult] = useState(null);

  const submit = async () => {
    const res = await axios.post(
     "http://localhost:4000/api/crop/predict",
      form
    );
    setResult(res.data.recommended_crop);
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-2xl font-bold mb-4">
        🌱 Crop Recommendation
      </h2>

      {Object.keys(form).map((k) => (
        <input
          key={k}
          placeholder={k}
          className="border p-2 w-full mb-2"
          onChange={e => setForm({...form, [k]: e.target.value})}
        />
      ))}

      <button
        onClick={submit}
        className="bg-green-600 text-white px-4 py-2 w-full mt-2 rounded hover:bg-green-700"
      >
        Get Best Crop
      </button>

      {result && (
        <div className="mt-4 p-4 bg-green-100 rounded">
          ✅ Recommended Crop: <b>{result}</b>
        </div>
      )}
    </div>
  );
}
