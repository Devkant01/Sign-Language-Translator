import * as tf from '@tensorflow/tfjs';

// Load webcam stream
export const loadWebcamStream = async (videoElement) => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'user' },
            audio: false
        });

        if (videoElement) {
            videoElement.srcObject = stream;
            return stream;
        }
    } catch (error) {
        console.error('Error accessing webcam:', error);
        throw error;
    }
};

// Stop webcam stream
export const stopWebcamStream = (stream) => {
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
};

// Download JSON file
export const downloadJSON = (data, filename = 'model.json') => {
    const jsonString = JSON.stringify(data);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
};

// Read file as text
export const readFileAsText = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsText(file);
    });
};

// Format number with precision
export const formatProbability = (value, precision = 2) => {
    return (value * 100).toFixed(precision);
};

// Speech synthesis
export const speak = (text) => {
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1;
        speechSynthesis.speak(utterance);
    }
};
