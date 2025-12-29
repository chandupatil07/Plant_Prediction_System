import json
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_PATH = os.path.join(BASE_DIR, "data", "crop_requirements.json")

# Load crop requirements data
with open(DATA_PATH, "r", encoding="utf-8") as f:
    CROP_DATA = json.load(f)

def get_crop_advice(crop_name):
    if not crop_name:
        return None

    crop_key = crop_name.lower().strip()

    return CROP_DATA.get(crop_key)
