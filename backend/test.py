import os
import numpy as np
from tensorflow.keras.models import load_model
import language_tool_python

print("1. Starting")

print("2. Loading model...")
model = load_model('my_model')
print("3. Model loaded")

print("4. Loading language tool...")
tool = language_tool_python.LanguageTool('en-US')
print("5. Tool loaded")

print("6. Done")