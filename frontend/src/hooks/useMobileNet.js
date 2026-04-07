import { useState, useEffect, useRef } from 'react';

export const useMobileNet = () => {
    const [model, setModel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadModel = async () => {
            try {
                setLoading(true);
                const ml5 = window.ml5;

                ml5.featureExtractor('MobileNet', (classifier) => {
                    setModel(classifier);
                    setLoading(false);
                });
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        loadModel();
    }, []);

    return { model, loading, error };
};
