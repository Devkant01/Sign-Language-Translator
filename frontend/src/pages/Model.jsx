import { useState, useRef } from 'react';
import { useKNNClassifier } from '../hooks/useKNNClassifier';

export default function Model() {
    const {
        classifier,
        mobileNetModel,
        loading,
        classes,
        classify
    } = useKNNClassifier();

    const videoRef = useRef(null);
    const [selectedClass, setSelectedClass] = useState(null);
    const [predictions, setPredictions] = useState('');
    const [confidence, setConfidence] = useState('0');

    const handleAddImage = async (classId) => {
        if (videoRef.current && mobileNetModel && classifier) {
            const canvas = document.createElement('canvas');
            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;

            const ctx = canvas.getContext('2d');
            ctx.drawImage(videoRef.current, 0, 0);

            const img = new window.Image();
            img.src = canvas.toDataURL();

            img.onload = async () => {
                const result = await classify(img);
                if (result) {
                    const className = classes[result.classIndex]?.name || 'Unknown';
                    const conf = (result.confidences[result.classIndex] * 100).toFixed(2);

                    setPredictions(className);
                    setConfidence(conf);
                }
            };
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightGray">
                <div className="text-center">
                    <img src="/loading.gif" alt="Loading..." className="w-32 h-32 mx-auto mb-4" />
                    <p className="text-xl text-dark">Loading Pre-trained Model...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-lightGray to-white py-8">
            <div className="max-w-7xl mx-auto px-4">
                <h1 className="text-4xl font-bold text-center mb-8">
                    <i className="fas fa-graduation-cap text-primary mr-2"></i>
                    Practice Your Skills
                </h1>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Video Section */}
                    <div className="md:col-span-2">
                        <div className="bg-gray-300 rounded-lg overflow-hidden aspect-video">
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Predictions Section */}
                    <div className="space-y-4">
                        <div className="bg-lightGray p-6 rounded-lg shadow-md">
                            <h3 className="text-lg font-bold mb-4">Predictions</h3>
                            <div className="space-y-3">
                                <div>
                                    <span className="font-semibold">Label:</span>
                                    <p className="text-2xl font-bold text-primary">{predictions || 'Waiting...'}</p>
                                </div>
                                <div>
                                    <span className="font-semibold">Confidence:</span>
                                    <p className="text-2xl font-bold text-primary">{confidence}%</p>
                                </div>
                            </div>
                        </div>

                        {/* Classes List */}
                        {classes.length > 0 && (
                            <div className="bg-white p-6 rounded-lg shadow-md">
                                <h3 className="text-lg font-bold mb-4">Available Classes</h3>
                                <div className="space-y-2 max-h-72 overflow-y-auto">
                                    {classes.map((cls) => (
                                        <button
                                            key={cls.id}
                                            onClick={() => handleAddImage(cls.id)}
                                            className="w-full text-left bg-lightGray hover:bg-primary hover:text-white px-4 py-3 rounded-lg transition-colors font-semibold"
                                        >
                                            {cls.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {classes.length === 0 && (
                    <div className="text-center mt-12">
                        <p className="text-xl text-gray-600">
                            No custom classes loaded. Please train a model first or upload an existing one.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
