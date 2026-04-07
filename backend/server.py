from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import cv2
import numpy as np
import base64
from tensorflow.keras.models import load_model
import mediapipe as mp
from my_functions import keypoint_extraction, image_process
import os

app = FastAPI()

# ✅ CORS (allow React frontend)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Load model
model = load_model("my_model")

# ✅ Mediapipe
mp_holistic = mp.solutions.holistic.Holistic()

# ✅ Sequence buffer
sequence = []
actions = np.array(os.listdir("data"))  # same as training

@app.get("/active")
async def active():
    return {"active": True}


@app.post("/predict")
async def predict(data: dict):
    global sequence

    sequence = data["keypoints"]

    input_data = np.array(sequence)
    prediction = model.predict(input_data[np.newaxis, :, :])

    label_index = np.argmax(prediction)
    confidence = float(np.max(prediction))

    return {
        "prediction": actions[label_index],
        "confidence": confidence
    }