import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CameraProvider } from './context/CameraContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Training from './pages/Training';
import SpeechToText from './pages/SpeechToText';
import Model from './pages/Model';
import About from './pages/About';
import './styles/globals.css';


function App() {
    return (
        <CameraProvider>
            <BrowserRouter>
                <div className="min-h-screen bg-[#020617]">
                    <div className='m-auto max-w-[80%]'>
                        {/* <Navbar /> */}
                        <main>
                            <Routes>
                                <Route path="/train" element={<Training />} />
                                <Route path="/" element={<SpeechToText />} />
                            </Routes>
                        </main>
                    </div>
                </div>
            </BrowserRouter>
        </CameraProvider>
    );
}

export default App;
