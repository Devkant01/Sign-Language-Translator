import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Camera, CameraOff } from 'lucide-react';
import { useCamera } from '../context/CameraContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    // const [isCameraActive, setIsCameraActive] = useState(false);
    const { isCameraActive, toggleCamera } = useCamera();
    return (
        <nav className="text-white shadow-lg py-4">
            <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">

                <Link to="/">
                    <p className="text-3xl font-bold">Sign Language Translator</p>
                    <p>Real-time gesture recognition using MediaPipe + LSTM</p>
                </Link>

                {/* Mobile menu button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden text-white text-2xl focus:outline-none"
                >
                    <i className="fas fa-bars"></i>
                </button>

                {/* Desktop menu */}
                {/*
                    <ul className="hidden md:flex space-x-8">
                        <li>
                            <Link
                                to="/"
                                className="hover:text-primary transition-colors"
                            >
                                Tutorials
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/training"
                                className="hover:text-primary transition-colors"
                            >
                                Training
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/model"
                                className="hover:text-primary transition-colors"
                            >
                                Test Your Skill
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/about"
                                className="hover:text-primary transition-colors"
                            >
                                About
                            </Link>
                        </li>
                    </ul>
                         */}
                {/* for chatgpt: .write from here code for camera */}
                <button onClick={toggleCamera}>
                    {isCameraActive ? (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-red-400">
                            <CameraOff />
                            <p>Stop Camera</p>
                        </div>
                    ) : (
                        <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-green-400">
                            <Camera />
                            <p>Start Camera</p>
                        </div>
                    )}
                </button>
            </div>

            {/* Mobile menu */}
            {
                isOpen && (
                    <div className="md:hidden pb-4">
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/"
                                    className="block hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Tutorials
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/training"
                                    className="block hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Training
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/model"
                                    className="block hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    Test Your Skill
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/about"
                                    className="block hover:text-primary transition-colors"
                                    onClick={() => setIsOpen(false)}
                                >
                                    About
                                </Link>
                            </li>
                        </ul>
                    </div>
                )
            }
        </nav >
    );
}
