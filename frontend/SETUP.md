# Sign Language Translator React - Setup & Installation

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
cd STL_FYP_React
npm install
```

### 2. Copy Media Files (Optional)
Copy your GIF files from the original project:

```bash
# Copy ISL Gifs
cp -r ../STL_FYP/static/ISL_Gifs ./public/

# Copy Letter Gifs
cp -r ../STL_FYP/static/letters ./public/

# Copy Images
cp -r ../STL_FYP/static/images ./public/
```

### 3. Run Development Server
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## Features Implemented

### ✅ Home Page (Tutorials)
- Search functionality for phrases
- Display ISL GIF animations
- Alphabet buttons (A-Z)
- Most commonly used phrases

### ✅ Training Page
- Train custom sign language models
- Real-time webcam capture
- Add multiple classes
- Save trained models as JSON
- Load pre-trained models

### ✅ Model Testing Page
- Practice ASL with pre-trained models
- Real-time sign recognition
- Confidence scores
- Live video stream

### ✅ About Page
- Project information
- Goals and objectives
- Links to training and practice pages

## Technology Stack

- **React 18** - UI Framework
- **Vite** - Build tool & dev server
- **TensorFlow.js** - ML library
- **MobileNet** - Feature extraction
- **KNN Classifier** - Classification
- **ml5.js** - Simplified ML API
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **FontAwesome** - Icons

## Project Structure

```
STL_FYP_React/
├── src/
│   ├── components/
│   │   └── Navbar.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Training.jsx
│   │   ├── Model.jsx
│   │   └── About.jsx
│   ├── hooks/
│   │   ├── useMobileNet.js
│   │   └── useKNNClassifier.js
│   ├── utils/
│   │   ├── islData.js
│   │   └── helpers.js
│   ├── styles/
│   │   └── globals.css
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
│   ├── ISL_Gifs/
│   ├── letters/
│   └── images/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## Building for Production

```bash
npm run build
npm run preview
```

The production build will be created in the `dist/` directory.

## Key Improvements Over Original

1. **Component-Based**: Modular React components
2. **State Management**: React hooks for ML models
3. **Modern Tooling**: Vite for faster builds
4. **Responsive Design**: TailwindCSS responsive classes
5. **Better Performance**: Optimized asset loading
6. **Type Safety**: Ready for TypeScript migration
7. **Mobile Friendly**: Responsive navigation and layouts
8. **Better UX**: Improved UI/UX with modern design patterns

## Troubleshooting

### Webcam Not Working
- Ensure HTTPS (in production)
- Check browser permissions
- Verify camera is not in use by another app

### Models Not Loading
- Check internet connection
- Verify CDN is accessible
- Check browser console for errors

### Style Issues
- Clear Node modules: `rm -rf node_modules && npm install`
- Rebuild Tailwind: `npm run dev`

## Future Enhancements

- [ ] User authentication
- [ ] Cloud model storage
- [ ] Multi-language support
- [ ] Performance optimization
- [ ] Progressive Web App (PWA)
- [ ] Mobile app (React Native)
- [ ] Advanced gesture recognition
- [ ] Speech-to-text integration
- [ ] Real-time multiplayer practice
- [ ] Analytics dashboard

## License

MIT License
