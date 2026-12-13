// Import useEffect and useState
import { useEffect, useState } from "react";

// Translation component
export default function Translation() {
            const [status, setStatus] = useState('');

            // Stores the English text inputted by the user
            const [english, setEnglish] = useState('');

            // Stores the Ukrainian translation
            const [ukrainian, setUkrainian] = useState('');

            // Runs when the English text changes
            useEffect(() => {
                // Variable for the user input
                const text = english.trim();

                // If the textarea is empty, clears the translation
                if (!text) {
                    setUkrainian('');
                    setStatus('');
                    return;
                }

                // Translation form English to Ukrainian
                async function translate() {
                    // Create a URL using the text from the user
                    const url = `https://api.mymemory.translated.net/get?q=${text}&langpair=en|uk`;

                    try {
                        const response = await fetch(url);

                        // Runs if an error is found
                        if (!response.ok) {
                            throw new Error(`HTTP ${response.status}`);
                    }
                    
                    const data = await response.json();

                    // Gets the translated text
                    const translatedText = data.responseData?.translatedText;

                    // Error if no translation was found
                    if (!translatedText) {
                        throw new Error('No translation found.');
                    }

                    // Shows the translation and clears any error messages
                    setUkrainian(translatedText);
                    setStatus('');
                } catch (error) {
                    // Shows an error and clears the previous translation
                    setUkrainian('');
                    setStatus(error.message || 'Translation failed.');
                }
            }

            // Translation request
            translate();
        }, [english]);

            return (
                <>
                    {/* Translation title */}
                    <section className='translation'>
                        <h1>Translator</h1>
                        <h3>Type in a word or phrase to get the translation</h3>
                    </section>

                    {/* Language translation textareas */}
                    <section className='translate'>

                        {/* English */}
                        <div className='english'>
                            <label><h3>English</h3></label>

                            {/* User input */}
                            <textarea id='english' value={english} onChange={(event) => setEnglish(event.target.value)} rows={5}></textarea>
                        </div>

                        {/* Ukrainian */}
                        <div className='ukrainian'>
                            <label><h3>Ukrainian</h3></label>

                            {/* Calls the translation found */}
                            <textarea id='ukrainian' value={ukrainian} rows={5}></textarea>
                        </div>
                    </section>
                </>
            );
        }