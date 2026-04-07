import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-lightGray to-white py-12">
            <div className="max-w-6xl mx-auto px-4">
                {/* Video Section */}
                <div className="flex justify-center mb-12">
                    <iframe
                        width="660"
                        height="415"
                        src="https://www.youtube.com/embed/TQHRHdGpT70?autoplay=0"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="rounded-lg shadow-lg"
                    ></iframe>
                </div>

                {/* Our Goal Card */}
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-primary">
                    <h2 className="text-3xl font-bold text-center mb-6">
                        Our Goal
                        <i className="fas fa-bullseye text-primary ml-2"></i>
                    </h2>
                    <p className="text-center text-lg text-gray-700 leading-relaxed">
                        Our prime goal is to create a platform for hearing/speech impaired people, which they can use to communicate smoothly at any circumstance.
                    </p>
                </div>

                {/* Make Your Own Sign Card */}
                <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-primary">
                    <h2 className="text-3xl font-bold text-center mb-6">
                        Make Your Own Sign
                        <i className="fab fa-joomla text-primary ml-2"></i>
                    </h2>
                    <p className="text-center text-lg text-gray-700 mb-6 leading-relaxed">
                        The user records his gestures into the model with the help of a camera, and then label that particular gesture.
                    </p>
                    <div className="flex justify-center mb-8">
                        <img
                            src="/images/TeachableMachine.png"
                            alt="Teachable Machine"
                            className="max-w-md rounded-lg shadow-md"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>
                    <div className="text-center">
                        <Link
                            to="/training"
                            className="inline-block bg-dark text-white px-8 py-3 rounded-lg hover:bg-primary transition-colors font-bold text-lg"
                        >
                            Make it Known!
                        </Link>
                    </div>
                </div>

                {/* Practice Your Skills Card */}
                <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-primary">
                    <h2 className="text-3xl font-bold text-center mb-6">
                        Practice Your Skills
                        <i className="fas fa-microphone text-primary ml-2"></i>
                    </h2>
                    <p className="text-center text-lg text-gray-700 mb-6 leading-relaxed">
                        When the user communicates with an opposite party using sign language, the pre-trained model then uses the recorded gestures to relay the desired message in the form of text or speech to the receiver.
                        <br />
                        <br />
                        The Model currently supports 21 alphabets/words signs in ASL. It can be used by a beginner user to practice his skills against the pre-trained model.
                    </p>
                    <div className="flex justify-center mb-8">
                        <img
                            src="/images/Model.png"
                            alt="Model"
                            className="max-w-md rounded-lg shadow-md"
                            onError={(e) => {
                                e.target.style.display = 'none';
                            }}
                        />
                    </div>
                    <div className="text-center">
                        <Link
                            to="/model"
                            className="inline-block bg-dark text-white px-8 py-3 rounded-lg hover:bg-primary transition-colors font-bold text-lg"
                        >
                            Start Practicing!
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
