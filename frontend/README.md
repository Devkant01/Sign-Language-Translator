# Sign Language Translator - React Version

A modern React-based web application that enables hearing/speech-impaired users to communicate efficiently in sign language by translating gestures to text/speech.

## Features

- **Train Your Own Model**: Record custom sign language gestures using ML5.js and transfer learning
- **Practice Alphabet Signs**: Test your ASL skills against pre-trained models
- **100+ Gestures**: Pre-trained models for common ISL phrases and alphabets
- **Real-time Recognition**: Live sign language detection and classification
- **Model Management**: Save and upload pre-trained models

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool
- **TensorFlow.js** - Machine learning in browser
- **ML5.js** - Simplified ML library
- **MobileNet** - Pre-trained feature extraction
- **KNN Classifier** - Custom classification
- **Tailwind CSS** - Styling
- **React Router** - Navigation

## Project Structure

```
STL_FYP_React/
├── src/
│   ├── components/        # Reusable React components
│   ├── pages/            # Page components
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── styles/           # CSS modules
│   ├── App.jsx
│   └── main.jsx
├── public/
│   ├── images/           # Static images
│   ├── letters/          # Alphabet GIFs
│   └── ISL_Gifs/        # ISL phrase GIFs
├── package.json
├── vite.config.js
└── index.html
```

## Installation & Setup

```bash
cd STL_FYP_React
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

## Pages

1. **Home (Tutorials)** - Browse 100+ common ASL phrases and alphabets
2. **Training** - Train custom sign language models
3. **Test Your Skill** - Practice with pre-trained models
4. **About** - Project information and goals

## License

MIT License - Copyright 2024
