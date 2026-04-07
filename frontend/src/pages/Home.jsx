import { useState, useEffect } from 'react';
import { getPhrasePath, getPhraseByKeyword, getAllKeywords, getLetterPath, ALPHABET_LETTERS } from '../utils/islData';

export default function Home() {
    const [selectedImage, setSelectedImage] = useState('/ISL_Gifs/65-sign-language-interpreter.gif');
    const [searchQuery, setSearchQuery] = useState('');
    const [allKeywords] = useState(getAllKeywords());

    const handleSearch = (e) => {
        e.preventDefault();
        const phrase = getPhraseByKeyword(searchQuery);

        if (phrase) {
            setSelectedImage(getPhrasePath(phrase[0]));
            setSearchQuery('');
        } else {
            alert('Not Found');
            setSearchQuery('');
        }
    };

    const handlePhraseClick = (phraseId) => {
        setSelectedImage(getPhrasePath(phraseId));
    };

    const handleLetterClick = (letter) => {
        setSelectedImage(getLetterPath(letter));
    };

    const commonPhraseIds = [47, 79, 20, 53, 81, 83, 56, 62, 29, 33, 34, 54, 5, 11, 3, 68];

    return (
        <div className="min-h-screen bg-gradient-to-b from-lightGray to-white">
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Header */}
                <h1 className="text-4xl md:text-5xl font-bold text-center mb-2 font-pacifico">
                    The Learning Spot <i className="fas fa-graduation-cap text-primary text-5xl"></i>
                </h1>

                {/* Search Section */}
                <div className="flex justify-center mb-8">
                    <form onSubmit={handleSearch} className="flex gap-3 w-full max-w-md">
                        <input
                            type="text"
                            placeholder="Search here"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                        <button
                            type="submit"
                            className="bg-dark text-white px-6 py-2 rounded-lg hover:bg-primary transition-colors shadow-md"
                        >
                            Search <i className="fas fa-search ml-2"></i>
                        </button>
                    </form>
                </div>

                {/* Main Content */}
                <div className="grid md:grid-cols-3 gap-8 mb-12">
                    {/* Image Display */}
                    <div className="md:col-span-1 flex justify-center">
                        <img
                            src={selectedImage}
                            alt="Sign demonstration"
                            className="w-full max-w-sm rounded-lg shadow-lg"
                            onError={(e) => {
                                e.target.src = '/ISL_Gifs/65-sign-language-interpreter.gif';
                            }}
                        />
                    </div>

                    {/* Phrases Section */}
                    <div className="md:col-span-2 bg-lightGray p-6 rounded-lg shadow-md">
                        <h3 className="text-2xl font-bold mb-4 text-center">
                            Most Commonly Used Phrases
                            <i className="fas fa-galactic-senate text-primary ml-2 text-3xl"></i>
                        </h3>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                {commonPhraseIds.slice(0, 8).map((id) => (
                                    <button
                                        key={id}
                                        onClick={() => handlePhraseClick(id)}
                                        className="w-full bg-white text-left px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition-colors shadow-sm border border-gray-200"
                                    >
                                        Phrase {id}
                                    </button>
                                ))}
                            </div>
                            <div className="space-y-2">
                                {commonPhraseIds.slice(8).map((id) => (
                                    <button
                                        key={id}
                                        onClick={() => handlePhraseClick(id)}
                                        className="w-full bg-white text-left px-4 py-2 rounded-lg hover:bg-primary hover:text-white transition-colors shadow-sm border border-gray-200"
                                    >
                                        Phrase {id}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Alphabets Section */}
                <div className="bg-white rounded-lg shadow-lg p-8">
                    <h2 className="text-3xl font-bold text-center mb-6">
                        Alphabets
                        <i className="fas fa-sort-alpha-up text-primary ml-2"></i>
                    </h2>

                    <div className="grid grid-cols-4 md:grid-cols-8 lg:grid-cols-13 gap-3">
                        {ALPHABET_LETTERS.map((letter) => (
                            <button
                                key={letter}
                                onClick={() => handleLetterClick(letter)}
                                className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 hover:from-primary hover:to-orange-600 text-xl font-bold text-dark hover:text-white transition-all transform hover:scale-110 shadow-md"
                            >
                                {letter.toUpperCase()}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
