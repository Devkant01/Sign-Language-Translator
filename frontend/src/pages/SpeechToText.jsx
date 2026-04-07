import React, { useState, useEffect } from "react";

const gifs = [
    '0-address.gif', '1-ahemdabad.gif', '2-all.gif', '3-any-questions.gif', '4-are-you-angry.gif', '5-are-you-hungry.gif', '6-assam.gif', '7-august.gif', '8-banana.gif', '9-banaras.gif', '10-banglore.gif', '11-be-careful.gif', '12-bridge.gif', '13-cat.gif', '14-christmas.gif', '15-church.gif', '16-cilinic.gif', '17-dasara.gif', '18-december.gif', '19-did-you-finish-homework.gif', '20-do-you-have-money.gif', '21-do-you-want-something-to-drink.gif', '22-do-you-watch-TV.gif', '23-dont-worry.gif', '24-flower-is-beautiful.gif', '25-good-afternoon.gif', '26-good-morning.gif', '27-good-question.gif', '28-grapes.gif', '29-hello.gif', '30-hindu.gif', '31-hyderabad.gif', '32-i-am-a-clerk.gif', '33-i-am-fine.gif', '34-i-am-sorry.gif', '35-i-am-thinking.gif', '36-i-am-tired.gif', '37-i-go-to-a-theatre.gif', '38-i-had-to-say-something-but-I-forgot.gif', '39-i-like-pink-colour.gif', '40-i-love-to-shop.gif', '41-job.gif', '42-july.gif', '43-june.gif', '44-karnataka.gif', '45-kerala.gif', '46-krishna.gif', '47-lets-go-for-lunch.gif', '48-mango.gif', '49-may.gif', '50-mile.gif', '51-mumbai.gif', '52-nagpur.gif', '53-nice-to-meet-you.gif', '54-open-the-door.gif', '55-pakistan.gif', '56-please-call-me-later.gif', '57-police-station.gif', '58-post-office.gif', '59-pune.gif', '60-punjab.gif', '61-saturday.gif', '62-shall-I-help-you.gif', '63-shall-we-go-together-tommorow.gif', '64-shop.gif', '65-sign-language-interpreter.gif', '66-sit-down.gif', '67-stand-up.gif', '68-take-care.gif', '69-temple.gif', '70-there-was-traffic-jam.gif', '71-thursday.gif', '72-toilet.gif', '73-tomato.gif', '74-tuesday.gif', '75-usa.gif', '76-village.gif', '77-wednesday.gif', '78-what-is-the-problem.gif', "79-what-is-today's-date.gif", '80-what-is-your-father-do.gif', '81-what-is-your-name.gif', '82-whats-up.gif', '83-where-is-the-bathroom.gif', '84-where-is-the-police-station.gif', '85-you-are-wrong.gif'
];

const keywords = ['address', 'ahemdabad', 'all', 'any questions', 'are you angry', 'are you hungry', 'assam', 'august', 'banana', 'banaras', 'banglore', 'be careful', 'bridge', 'cat', 'christmas', 'church', 'cilinic', 'dasara', 'december', 'did you finish homework', 'do you have money', 'do you want something to drink', 'do you watch TV', 'dont worry', 'flower is beautiful', 'good afternoon', 'good morning', 'good question', 'grapes', 'hello', 'hindu', 'hyderabad', 'i am a clerk', 'i am fine', 'i am sorry', 'i am thinking', 'i am tired', 'i go to a theatre', 'i had to say something but I forgot', 'i like pink colour', 'i love to shop', 'job', 'july', 'june', 'karnataka', 'kerala', 'krishna', 'lets go for lunch', 'mango', 'may', 'mile', 'mumbai', 'nagpur', 'nice to meet you', 'open the door', 'pakistan', 'please call me later', 'police station', 'post office', 'pune', 'punjab', 'saturday', 'shall I help you', 'shall we go together tommorow', 'shop', 'sign language interpreter', 'sit down', 'stand up', 'take care', 'temple', 'there was traffic jam', 'thursday', 'toilet', 'tomato', 'tuesday', 'usa', 'village', 'wednesday', 'what is the problem', "what is today's date", 'what is your father do', 'what is your name', 'whats up', 'where is the bathroom', 'where is the police station', 'you are wrong'];

const popular = [
    'good morning',
    'what is your name',
    'i am sorry',
    'take care',
    'i am fine',
    'are you angry',
    'are you hungry',
    'good afternoon',
    'nice to meet you'
];

export default function TutorialPage() {
    const [input, setInput] = useState("");
    const [gif, setGif] = useState(null);
    const [suggestions, setSuggestions] = useState([]);
    const [noMatch, setNoMatch] = useState(false);
    const [listening, setListening] = useState(false);

    const handleSearch = () => {
        const val = input.toLowerCase().trim();

        const exactIdx = keywords.findIndex(k => k === val);

        if (exactIdx !== -1) {
            setGif(`/ISL_Gifs/${gifs[exactIdx]}`);
            setSuggestions([]);
            setNoMatch(false);
            return;
        }

        const similar = keywords.filter(k => k.includes(val) || val.includes(k));

        if (similar.length > 0) {
            setSuggestions(similar.slice(0, 5));
            setGif(null);
            setNoMatch(true);
        } else {
            setSuggestions([]);
            setGif(null);
            setNoMatch(true);
        }
    };

    const playLetters = async (text) => {
        for (let char of text.toLowerCase()) {
            if (char >= 'a' && char <= 'z') {
                setGif(`/letters/${char}.gif`);
                await new Promise(res => setTimeout(res, 800));
            }
        }
    };

    const startSpeech = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Speech not supported, check your browser compatibility.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = "en-US";
        recognition.start();
        setListening(true);

        recognition.onresult = (e) => {
            const text = e.results[0][0].transcript;
            setInput(text);
            setListening(false);
        };

        recognition.onerror = () => setListening(false);
    };

    return (
        <div className="min-h-screen bg-[#0b1220] text-white p-6">
            <div className="max-w-6xl mx-auto">

                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">ISL Learning Assistant</h1>
                        <p className="text-gray-400">Text / Voice → Sign Tutorial</p>
                    </div>
                    <button
                        onClick={startSpeech}
                        className="bg-blue-600 px-4 py-2 rounded-xl"
                    >
                        {listening ? "Listening..." : "🎤 Speak"}
                    </button>
                </div>

                <div className="bg-[#111827] p-6 rounded-2xl border border-gray-700">
                    <div className="flex gap-4 mb-4">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type something..."
                            className="flex-1 p-3 rounded-xl bg-[#020617] border border-gray-600"
                        />
                        <button
                            onClick={handleSearch}
                            className="bg-blue-500 px-6 rounded-xl"
                        >
                            Search
                        </button>
                    </div>

                    <div className="h-96 flex flex-col items-center justify-center bg-[#020617] rounded-xl gap-4">

                        {gif ? (
                            <img src={gif} alt="isl" className="h-full object-contain" />
                        ) : (
                            <>
                                <div className="flex flex-col items-center gap-3 text-gray-400">
                                    <img
                                        src="/placeholder-hand.png"
                                        className="w-24 opacity-70 invert"
                                    />
                                    <p>Search or speak to learn signs</p>
                                </div>

                                {noMatch && (
                                    <>
                                        <p className="text-lg text-red-400">No exact match found 🤔</p>

                                        <button
                                            onClick={() => playLetters(input)}
                                            className="bg-blue-600 px-4 py-2 rounded-xl"
                                        >
                                            Show as Letters
                                        </button>

                                        {suggestions.length > 0 && (
                                            <div className="flex flex-col items-center gap-2 mt-2">
                                                <p className="text-sm text-gray-400">Maybe you are looking for:</p>
                                                <div className="flex flex-wrap gap-2 justify-center">
                                                    {suggestions.map((s, i) => (
                                                        <button
                                                            key={i}
                                                            onClick={() => {
                                                                setInput(s);
                                                                setSuggestions([]);
                                                                setNoMatch(false);
                                                            }}
                                                            className="bg-[#1f2937] px-3 py-1 rounded-lg hover:bg-blue-600"
                                                        >
                                                            {s}
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </>
                        )}

                    </div>

                </div>

                {/* Popular Signs */}
                <div className="mt-8">
                    <h2 className="text-xl font-semibold mb-4 text-gray-300">Popular Signs</h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {popular.map((text, i) => (
                            <button
                                key={i}
                                onClick={() => {
                                    setInput(text);
                                    const idx = keywords.findIndex(k => k === text);
                                    if (idx !== -1) setGif(`/ISL_Gifs/${gifs[idx]}`);
                                }}
                                className="bg-[#111827] border border-gray-700 rounded-xl p-4 hover:bg-blue-600 transition text-center"
                            >
                                {text}
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
