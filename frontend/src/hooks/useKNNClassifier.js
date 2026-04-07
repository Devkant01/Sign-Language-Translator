import { useState, useEffect, useRef, useCallback } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as mobilenet from '@tensorflow-models/mobilenet';
import * as knnClassifier from '@tensorflow-models/knn-classifier';

export const useKNNClassifier = () => {
    const [classifier, setClassifier] = useState(null);
    const [mobileNetModel, setMobileNetModel] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [classes, setClasses] = useState([]);

    useEffect(() => {
        const initializeModels = async () => {
            try {
                setLoading(true);
                const knn = knnClassifier.create();
                const mobilenetModel = await mobilenet.load();

                setClassifier(knn);
                setMobileNetModel(mobilenetModel);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
            }
        };

        initializeModels();
    }, []);

    const addClass = useCallback((className) => {
        setClasses(prev => {
            if (!prev.find(c => c.name === className)) {
                return [...prev, { id: prev.length + 1, name: className, count: 0 }];
            }
            return prev;
        });
    }, []);

    const addExample = useCallback((activation, classId) => {
        if (classifier) {
            classifier.addExample(activation, classId);
            setClasses(prev =>
                prev.map(c =>
                    c.id === classId ? { ...c, count: c.count + 1 } : c
                )
            );
        }
    }, [classifier]);

    const getCaptureActivation = useCallback(async (img) => {
        if (mobileNetModel) {
            return mobileNetModel.infer(img, 'conv_preds');
        }
        return null;
    }, [mobileNetModel]);

    const classify = useCallback(async (img) => {
        if (classifier && mobileNetModel) {
            const activation = mobileNetModel.infer(img, 'conv_preds');
            const predictions = await classifier.predictClass(activation);
            return predictions;
        }
        return null;
    }, [classifier, mobileNetModel]);

    const saveModel = useCallback(() => {
        if (classifier) {
            const datasets = classifier.getClassifierDataset();
            const datasetObject = {};

            classes.forEach((c, i) => {
                if (datasets[c.id]) {
                    datasetObject[c.name] = Array.from(datasets[c.id].dataSync());
                }
            });

            return JSON.stringify(datasetObject);
        }
        return null;
    }, [classifier, classes]);

    const loadModel = useCallback(async (modelData) => {
        if (classifier) {
            try {
                const tensorObj = JSON.parse(modelData);

                Object.keys(tensorObj).forEach((key, idx) => {
                    const data = tensorObj[key];
                    tensorObj[key] = tf.tensor(data, [data.length / 1024, 1024]);
                    setClasses(prev => [...prev, { id: idx + 1, name: key, count: 0 }]);
                });

                classifier.setClassifierDataset(tensorObj);
                return true;
            } catch (err) {
                setError(err.message);
                return false;
            }
        }
        return false;
    }, [classifier]);

    return {
        classifier,
        mobileNetModel,
        loading,
        error,
        classes,
        addClass,
        addExample,
        getCaptureActivation,
        classify,
        saveModel,
        loadModel
    };
};
