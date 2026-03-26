import pandas as pd
from sklearn.preprocessing import LabelEncoder
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
data = pd.read_csv("dataset/job_dataset.csv")

# Encode categorical columns
degree_encoder = LabelEncoder()
spec_encoder = LabelEncoder()
job_encoder = LabelEncoder()

data["degree"] = degree_encoder.fit_transform(data["degree"])
data["specialization"] = spec_encoder.fit_transform(data["specialization"])
data["job_role"] = job_encoder.fit_transform(data["job_role"])

# Features and target
X = data[["degree", "specialization", "cgpa"]]
y = data["job_role"]

# Train model
model = RandomForestClassifier()
model.fit(X, y)

# Save model and encoders
joblib.dump(model, "models/job_model.pkl")
joblib.dump(degree_encoder, "models/degree_encoder.pkl")
joblib.dump(spec_encoder, "models/spec_encoder.pkl")
joblib.dump(job_encoder, "models/job_encoder.pkl")

print("Model trained and saved successfully")