import { createContext, useContext, useRef, useState } from "react";

const CameraContext = createContext();

export const CameraProvider = ({ children }) => {
    const streamRef = useRef(null);
    const [isCameraActive, setIsCameraActive] = useState(false);

    const startCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            streamRef.current = stream;
            setIsCameraActive(true);
        } catch (err) {
            console.error("Camera error: ", err);
            alert("Camera permission denied or not available");
        }
    };

    const stopCamera = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        setIsCameraActive(false);
    };

    const toggleCamera = () => {
        isCameraActive ? stopCamera() : startCamera();
    };

    return (
        <CameraContext.Provider value={{ streamRef, isCameraActive, toggleCamera }}>
            {children}
        </CameraContext.Provider>
    );
};

export const useCamera = () => useContext(CameraContext);
