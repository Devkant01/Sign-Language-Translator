#!/bin/bash

# Sign Language Translator React - Asset Copy Script
# Run this script to copy media files from original project

echo "Copying ISL Gifs..."
cp -r ../STL_FYP/static/ISL_Gifs/* ./public/ISL_Gifs/ 2>/dev/null || echo "ISL_Gifs folder not found"

echo "Copying Letter Gifs..."
cp -r ../STL_FYP/static/letters/* ./public/letters/ 2>/dev/null || echo "Letters folder not found"

echo "Copying Images..."
cp -r ../STL_FYP/static/images/* ./public/images/ 2>/dev/null || echo "Images folder not found"

echo "Done! Media files copied successfully."
echo ""
echo "To start the development server, run: npm run dev"
