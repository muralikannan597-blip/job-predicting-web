import joblib
import pandas as pd

model = joblib.load("models/job_model.pkl")
degree_encoder = joblib.load("models/degree_encoder.pkl")
spec_encoder = joblib.load("models/spec_encoder.pkl")
job_encoder = joblib.load("models/job_encoder.pkl")


def predict_job(degree, specialization, cgpa):

    degree_encoded = degree_encoder.transform([degree])[0]
    spec_encoded = spec_encoder.transform([specialization])[0]

    data = pd.DataFrame(
        [[degree_encoded, spec_encoded, cgpa]],
        columns=["degree", "specialization", "cgpa"]
    )

    probabilities = model.predict_proba(data)[0]

    top_indices = probabilities.argsort()[-3:][::-1]

    results = []

    for i in top_indices:
        job = job_encoder.inverse_transform([i])[0]
        confidence = round(probabilities[i] * 100, 2)

        results.append({
            "role": job,
            "confidence": f"{confidence}%"
        })

    return results