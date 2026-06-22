


import { useState } from "react";

function Translator() {
    const [text, setText] = useState("");
    const [translatedText, setTranslatedText] = useState("");
    const [language, setLanguage] = useState("hi");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const translateText = async () => {
        if (!text.trim()) {
            setError("Please enter some text");
            return;
        }

        setLoading(true);
        setError("");
        setTranslatedText("");

        try {
            const response = await fetch(
                "https://openl-translate.p.rapidapi.com/translate/bulk",
                {
                    method: "POST",
                    headers: {
                        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
                        "x-rapidapi-host": "openl-translate.p.rapidapi.com",
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        target_lang: language,
                        text: [text],
                    }),
                }
            );


            if (!response.ok) {

                const errorText = await response.text();
                console.log(errorText);
                throw new Error(errorText);

                // throw new Error("Translation failed");
            }

            const data = await response.json();
            console.log(data);


            setTranslatedText(
                data?.data?.translations?.[0]?.translatedText ||
                "No translation found"
            );
        } catch (err) {
            setError(err.message);
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const copyText = () => {
        navigator.clipboard.writeText(translatedText);
        alert("Copied!");
    };

    return (
        <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-2xl">
            <h1 className="text-3xl font-bold text-center mb-6">
                Language Translator
            </h1>

            <textarea
                rows={5}
                className="w-full border p-3 rounded-lg outline-none"
                placeholder="Enter English text..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <select
                className="w-full border p-3 rounded-lg mt-4"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
            >
                <option value="hi">Hindi</option>
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="ja">Japanese</option>
                <option value="zh-CN">Chinese</option>
                <option value="ar">Arabic</option>
            </select>

            <button
                onClick={translateText}
                className="w-full bg-blue-600 text-white py-3 mt-4 rounded-lg hover:bg-blue-700"
            >
                {loading ? "Translating..." : "Translate"}
            </button>

            {error && (
                <div className="bg-red-100 text-red-700 p-3 rounded mt-4">
                    {error}
                </div>
            )}

            {translatedText && (
                <div className="mt-6">
                    <div className="flex justify-between items-center mb-2">
                        <h2 className="font-bold text-xl">
                            Translation
                        </h2>

                        <button
                            onClick={copyText}
                            className="bg-green-600 text-white px-3 py-1 rounded"
                        >
                            Copy
                        </button>
                    </div>

                    <div className="bg-gray-100 p-4 rounded-lg">
                        {translatedText}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Translator;



