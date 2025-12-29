# ####****old MODEL CODE **#####


# from flask_cors import CORS
# from flask import Flask, request, jsonify
# import tensorflow as tf
# import numpy as np
# from PIL import Image
# import io
# import json
# import os
# import joblib
# from advisory import get_crop_advice

# app = Flask(__name__)
# CORS(app)

# # =========================================================
# # BASE PATH
# # =========================================================
# BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# # =========================================================
# # PLANT DISEASE MODEL FILES
# # =========================================================
# PLANT_MODEL_PATH = os.path.join(BASE_DIR, "plant_disease_model.keras")
# CLASS_NAMES_PATH = os.path.join(BASE_DIR, "class_names.json")

# # =========================================================
# # CROP RECOMMENDATION MODEL FILES
# # =========================================================
# CROP_MODEL_PATH = os.path.join(BASE_DIR, "crop_model.pkl")
# CROP_ENCODER_PATH = os.path.join(BASE_DIR, "crop_encoder.pkl")

# # =========================================================
# # LOAD PLANT DISEASE MODEL
# # =========================================================
# plant_model = tf.keras.models.load_model(PLANT_MODEL_PATH, compile=False)

# with open(CLASS_NAMES_PATH, "r") as f:
#     CLASS_NAMES = json.load(f)

# print("✅ Plant Disease Model Loaded")
# print("Classes:", CLASS_NAMES)

# # =========================================================
# # LOAD CROP RECOMMENDATION MODEL
# # =========================================================
# crop_model = joblib.load(CROP_MODEL_PATH)
# crop_encoder = joblib.load(CROP_ENCODER_PATH)

# print("✅ Crop Recommendation Model Loaded")

# # =========================================================
# # IMAGE PREPROCESS FUNCTION
# # =========================================================
# def preprocess_image(image_bytes):
#     img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
#     img = img.resize((224, 224))
#     img = np.array(img) / 255.0
#     img = np.expand_dims(img, axis=0)
#     return img

# # =========================================================
# # PLANT DISEASE PREDICTION API (UNCHANGED)
# # =========================================================
# @app.route("/predict", methods=["POST"])
# def predict_disease():
#     if "file" not in request.files:
#         return jsonify({"error": "No file uploaded"}), 400

#     file = request.files["file"]
#     img_bytes = file.read()
#     img = preprocess_image(img_bytes)

#     preds = plant_model.predict(img)
#     class_id = int(np.argmax(preds[0]))
#     confidence = float(np.max(preds[0]))

#     return jsonify({
#         "type": "plant_disease",
#         "prediction": CLASS_NAMES[class_id],
#         "confidence": round(confidence, 4)
#     })

# # =========================================================
# # CROP RECOMMENDATION API (NEW)
# # =========================================================
# @app.route("/predict-crop", methods=["POST"])
# def predict_crop():
#     data = request.json

#     required_fields = ["N", "P", "K", "temperature", "humidity", "ph", "rainfall"]
#     for field in required_fields:
#         if field not in data:
#             return jsonify({"error": f"Missing field: {field}"}), 400

#     features = np.array([[
#         data["N"],
#         data["P"],
#         data["K"],
#         data["temperature"],
#         data["humidity"],
#         data["ph"],
#         data["rainfall"]
#     ]])

#     prediction = crop_model.predict(features)
#     crop_name = crop_encoder.inverse_transform(prediction)[0]

#     return jsonify({
#         "type": "crop_recommendation",
#         "recommended_crop": crop_name
#     })


# ###*** Crop Advice***###


# @app.route("/crop-advice", methods=["POST"])
# def crop_advice():
#     data = request.json
#     crop = data.get("crop")

#     advice = get_crop_advice(crop)

#     if not advice:
#         return jsonify({"error": "No data available"}), 404

#     return jsonify({
#         "crop": crop,
#         "advice": advice,
#         "type": "crop_advisory"
#     })


# # =========================================================
# # RUN SERVER
# # =========================================================
# if __name__ == "__main__":
#     app.run(host="0.0.0.0", port=5000, debug=True)




##*****NEW CODE ADDED  HERE*****#####
from flask_cors import CORS
from flask import Flask, request, jsonify
import tensorflow as tf
import numpy as np
from PIL import Image
import io
import json
import os
import joblib
import requests
from advisory import get_crop_advice

app = Flask(__name__)
CORS(app)

# =========================================================
# BASE PATH
# =========================================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# =========================================================
# WEATHER API
# =========================================================
WEATHER_API_KEY = "20f505b57ac6312d42352e3547fedc4c"

def get_weather(lat, lon):
    url = (
        f"https://api.openweathermap.org/data/2.5/weather?"
        f"lat={lat}&lon={lon}&appid={WEATHER_API_KEY}&units=metric"
    )

    res = requests.get(url).json()

    return {
        "temperature": res["main"]["temp"],
        "humidity": res["main"]["humidity"],
        "rainfall": res.get("rain", {}).get("1h", 0),
        "location": res.get("name", "Unknown")
    }

# =========================================================
# PLANT DISEASE MODEL FILES
# =========================================================
PLANT_MODEL_PATH = os.path.join(BASE_DIR, "plant_disease_model.keras")
CLASS_NAMES_PATH = os.path.join(BASE_DIR, "class_names.json")

# =========================================================
# CROP RECOMMENDATION MODEL FILES
# =========================================================
CROP_MODEL_PATH = os.path.join(BASE_DIR, "crop_model.pkl")
CROP_ENCODER_PATH = os.path.join(BASE_DIR, "crop_encoder.pkl")

# =========================================================
# LOAD MODELS
# =========================================================
plant_model = tf.keras.models.load_model(PLANT_MODEL_PATH, compile=False)

with open(CLASS_NAMES_PATH, "r") as f:
    CLASS_NAMES = json.load(f)

crop_model = joblib.load(CROP_MODEL_PATH)
crop_encoder = joblib.load(CROP_ENCODER_PATH)

print("✅ All models loaded successfully")

# =========================================================
# IMAGE PREPROCESS
# =========================================================
def preprocess_image(image_bytes):
    img = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    img = img.resize((224, 224))
    img = np.array(img) / 255.0
    img = np.expand_dims(img, axis=0)
    return img

# =========================================================
# 1️⃣ PLANT DISEASE API
# =========================================================
@app.route("/predict", methods=["POST"])
def predict_disease():
    file = request.files.get("file")
    if not file:
        return jsonify({"error": "No file uploaded"}), 400

    img = preprocess_image(file.read())
    preds = plant_model.predict(img)

    class_id = int(np.argmax(preds[0]))
    confidence = float(np.max(preds[0]))

    return jsonify({
        "type": "plant_disease",
        "prediction": CLASS_NAMES[class_id],
        "confidence": round(confidence, 4)
    })

# =========================================================
# 2️⃣ AUTO CROP RECOMMENDATION (NO USER INPUT)
# =========================================================
@app.route("/auto-crop", methods=["POST"])
def auto_crop():
    data = request.json
    lat = data["lat"]
    lon = data["lon"]

    weather = get_weather(lat, lon)

    # Default Indian soil values (can improve later)
    N, P, K, ph = 90, 42, 43, 6.5

    features = np.array([[
        N,
        P,
        K,
        weather["temperature"],
        weather["humidity"],
        ph,
        weather["rainfall"]
    ]])

    prediction = crop_model.predict(features)
    crop_name = crop_encoder.inverse_transform(prediction)[0]

    return jsonify({
        "type": "auto_crop_recommendation",
        "crop": crop_name,
        "weather": weather
    })

# =========================================================
# 3️⃣ CROP ADVISORY
# =========================================================
@app.route("/crop-advice", methods=["POST"])
def crop_advice():
    crop = request.json.get("crop")
    advice = get_crop_advice(crop)

    if not advice:
        return jsonify({"error": "No advisory found"}), 404

    return jsonify({
        "type": "crop_advisory",
        "crop": crop,
        "advice": advice
    })

# =========================================================
# RUN SERVER
# =========================================================
if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
