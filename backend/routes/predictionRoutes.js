import express from "express";
import axios from "axios";

const router = express.Router();

router.post("/predict", async (req, res) => {
  try {
    const response = await axios.post(
      "http://127.0.0.1:5000/predict-crop",
      req.body
    );
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ error: "ML server error" });
  }
});

export default router;
