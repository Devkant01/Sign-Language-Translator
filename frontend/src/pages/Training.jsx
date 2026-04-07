import { useEffect, useRef, useState } from 'react';
import { useCamera } from '../context/CameraContext';
import Navbar from '../components/Navbar';
import { Camera } from "lucide-react";

export default function Training() {

    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [predictions, setPredictions] = useState('');
    const [confidence, setConfidence] = useState(0);
    const [isBackendConnected, setIsBackendConnected] = useState(false);

    const { streamRef, isCameraActive } = useCamera();

    const [autoSpeak, setAutoSpeak] = useState(false);
    const [lastSpoken, setLastSpoken] = useState('');

    // check backend connection
    useEffect(() => {
        let mounted = true;

        const checkBackend = async () => {
            try {
                const res = await fetch("http://127.0.0.1:8000/active");
                if (!res.ok) throw new Error("Backend not reachable");

                const data = await res.json();
                if (mounted) setIsBackendConnected(Boolean(data?.active));
            } catch {
                if (mounted) setIsBackendConnected(false);
            }
        };

        checkBackend();
        const intervalId = setInterval(checkBackend, 5000);

        return () => {
            mounted = false;
            clearInterval(intervalId);
        };
    }, []);

    // attach camera
    useEffect(() => {
        if (videoRef.current && streamRef.current) {
            videoRef.current.srcObject = streamRef.current;
            videoRef.current.play();
        }
    }, [isCameraActive]);

    const sendKeypoints = async (keypoints) => {
        try {
            const res = await fetch("http://127.0.0.1:8000/predict", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ keypoints }),
            });
            return await res.json();
        } catch {
            return { prediction: "", confidence: 0 };
        }
    };

    useEffect(() => {
        if (!isCameraActive || !videoRef.current) return;

        let camera = null;

        const hands = new window.Hands({
            locateFile: (file) =>
                `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`,
        });

        hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 1,
            minDetectionConfidence: 0.7,
            minTrackingConfidence: 0.7,
        });

        let sequence = [];

        hands.onResults(async (results) => {

            const canvas = canvasRef.current;
            const ctx = canvas.getContext("2d");

            canvas.width = videoRef.current.videoWidth;
            canvas.height = videoRef.current.videoHeight;

            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(results.image, 0, 0, canvas.width, canvas.height);

            // 🔥 DRAW MEDIAPIPE LANDMARKS
            if (results.multiHandLandmarks) {
                for (const landmarks of results.multiHandLandmarks) {

                    window.drawConnectors(
                        ctx,
                        landmarks,
                        window.HAND_CONNECTIONS,
                        { color: "#00FF00", lineWidth: 4 }
                    );

                    window.drawLandmarks(
                        ctx,
                        landmarks,
                        { color: "#FF0000", lineWidth: 2 }
                    );
                }
            }

            // ===== MODEL INPUT =====
            let lh = new Array(63).fill(0);
            let rh = new Array(63).fill(0);

            if (results.multiHandLandmarks) {
                results.multiHandLandmarks.forEach((hand, i) => {
                    const points = hand.flatMap(p => [p.x, p.y, p.z]);
                    if (i === 0) lh = points;
                    else rh = points;
                });
            }

            const keypoints = [...lh, ...rh];

            sequence.push(keypoints);
            sequence = sequence.slice(-10);

            if (sequence.length === 10) {
                const result = await sendKeypoints(sequence);

                if (result.prediction) {
                    setPredictions(result.prediction);
                    setConfidence(Math.floor(result.confidence * 100));
                }
            }
        });

        camera = new window.Camera(videoRef.current, {
            onFrame: async () => {
                await hands.send({ image: videoRef.current });
            },
            width: 640,
            height: 480,
        });

        camera.start();

        return () => {
            if (camera) camera.stop();
        };

    }, [isCameraActive]);

    // auto speak
    useEffect(() => {
        if (!autoSpeak || !predictions) return;

        if (predictions !== lastSpoken) {
            window.speechSynthesis.cancel();
            const msg = new SpeechSynthesisUtterance(predictions);
            window.speechSynthesis.speak(msg);
            setLastSpoken(predictions);
        }
    }, [predictions, autoSpeak]);

    return (
        <div className="min-h-screen bg-[#020617] text-white border rounded-2xl border-blue-500">

            <div className="mx-auto px-6 py-4">
                <Navbar />
                <div className="grid md:grid-cols-2 gap-8 mt-4">

                    {/* CAMERA */}
                    <div className="relative bg-[#0f172a] rounded-2xl overflow-hidden shadow-xl border border-gray-800">

                        {isCameraActive ? (
                            <>
                                <video
                                    ref={videoRef}
                                    autoPlay
                                    playsInline
                                    muted
                                    className="w-full h-full object-cover"
                                />

                                <canvas
                                    ref={canvasRef}
                                    className="absolute top-0 left-0 w-full h-full"
                                />

                                {/* LIVE BADGE */}
                                <div className="absolute top-3 left-3 bg-red-600 px-3 py-1 text-xs rounded-full animate-pulse">
                                    ● LIVE
                                </div>
                            </>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                <Camera size={50} className="mb-2 opacity-50" />
                                <p>Camera is off</p>
                            </div>
                        )}

                    </div>

                    {/* RIGHT PANEL */}
                    <div className="space-y-5">

                        {/* GESTURE CARD */}
                        <div className="bg-[#1e293b] p-5 rounded-xl border border-gray-700 shadow-md">
                            <p className="text-sm text-gray-400">Detected Gesture</p>
                            <h2 className="text-4xl text-green-400 mt-2 font-bold tracking-wide">
                                {predictions || "--"}
                            </h2>
                        </div>

                        {/* CONFIDENCE BAR */}
                        <div className="bg-[#1e293b] p-5 rounded-xl border border-gray-700 shadow-md">
                            <p className="text-sm text-gray-400 mb-2">Confidence</p>

                            <div className="w-full bg-gray-700 rounded-full h-3">
                                <div
                                    className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                                    style={{ width: `${confidence}%` }}
                                />
                            </div>

                            <p className="mt-2 text-blue-400 font-semibold">
                                {confidence}%
                            </p>
                        </div>

                        {/* STATUS */}
                        <div className="bg-[#0f172a] border border-gray-800 rounded-xl p-4 text-sm text-gray-400">
                            <p className="text-green-400 font-semibold mb-1">System Status</p>
                            {isCameraActive ? (
                                <p className='text-green-500'>✔ Camera: Active</p>
                            ) : (
                                <p className="text-red-500">✖ Camera: Inactive</p>
                            )

                            }
                            <p className='text-green-500'>✔ Model: Loaded</p>
                            {isBackendConnected ? (
                                <p className='text-green-500'>✔ Backend: Connected</p>
                            ) : (
                                <p className="text-red-500">✖ Backend: Disconnected</p>
                            )}
                        </div>

                        {/* SPEAK + AUTO */}
                        <div className="flex gap-3">

                            <button
                                onClick={() => {
                                    if (!predictions) return;
                                    window.speechSynthesis.cancel();
                                    const msg = new SpeechSynthesisUtterance(predictions);
                                    window.speechSynthesis.speak(msg);
                                }}
                                className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded-xl font-semibold shadow-lg"
                            >
                                🔊 Speak
                            </button>

                            <button
                                onClick={() => setAutoSpeak(!autoSpeak)}
                                className={`px-4 py-3 rounded-xl font-semibold shadow ${autoSpeak
                                    ? "bg-green-600 hover:bg-green-700"
                                    : "bg-gray-700 hover:bg-gray-600"
                                    }`}
                            >
                                {autoSpeak ? "Auto ON" : "Auto OFF"}
                            </button>

                        </div>

                        {/* ABOUT PANEL */}
                        <div className="bg-[#0f172a] border border-gray-800 rounded-xl p-4 text-sm text-gray-400">
                            <p className="mb-2 text-blue-400 font-semibold">About</p>
                            <p>
                                This system detects hand gestures in real-time using MediaPipe
                                and predicts signs using an LSTM neural network.
                            </p>
                        </div>

                    </div>

                </div>
                <div className='w-fit mx-auto mt-6 text-gray-500'>
                    Made with ❤️ by <a href="https://linkedin.com/in/devkant01">Devkant</a>, <a href="https://www.instagram.com/swa.stik_143/">Swastik</a>, <a href="https://www.linkedin.com/in/sowmya-sri-lakshmi-boorle-a14098258/">Sowmya</a> & <a href="https://www.instagram.com/sashank_07_/">Sashank</a>
                </div>
            </div>
        </div>
    );
}