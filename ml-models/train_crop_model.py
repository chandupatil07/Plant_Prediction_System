import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder
import joblib

# Load dataset
data = pd.read_csv("data/Crop_recommendation.csv")

# Features and label
X = data.drop("label", axis=1)
y = data["label"]

# Encode crop names
encoder = LabelEncoder()
y_encoded = encoder.fit_transform(y)

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y_encoded, test_size=0.2, random_state=42
)

# Train model
model = RandomForestClassifier(
    n_estimators=200,
    random_state=42
)
model.fit(X_train, y_train)

# Save model & encoder
joblib.dump(model, "crop_model.pkl")
joblib.dump(encoder, "crop_encoder.pkl")

print("✅ Crop Recommendation Model Trained Successfully")
