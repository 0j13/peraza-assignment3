import { useEffect, useState } from "react";

export default function Translation() {
            const [status, setStatus] = useState('');
            const [english, setEnglish] = useState('');
            const [ukrainian, setUkrainian] = useState('');

            useEffect(() => {
                const text = english.trim();

                if (!text) {
                    setUkrainian('');
                    setStatus('');
                    return;
                }

                async function translate() {
                    const url = `https://api.mymemory.translated.net/get?q=${text}&langpair=en|uk`;

                    try {
                        const response = await fetch(url);

                        if (!response.ok) {
                            throw new Error(`HTTP ${response.status}`);
                    }

                    const data = await response.json();
                    const translatedText = data.responseData?.translatedText;

                    if (!translatedText) {
                        throw new Error('No translation found.');
                    }

                    setUkrainian(translatedText);
                    setStatus('');
                } catch (error) {
                    setUkrainian('');
                    setStatus(error.message || 'Translation failed.');
                }
            }
            translate();
        }, [english]);

            return (
                <>
                    <section className='translation'>
                        <h1>Translator</h1>
                        <h3>Type in a word or phrase to get the translation</h3>
                    </section>
                    <section className='translate'>
                        <div className='english'>
                            <label><h3>English</h3></label>
                            <textarea id='english' value={english} onChange={(event) => setEnglish(event.target.value)} rows={5}></textarea>
                        </div>

                        <div className='ukrainian'>
                            <label><h3>Ukrainian</h3></label>
                            <textarea id='ukrainian' value={ukrainian} rows={5}></textarea>
                        </div>
                    </section>
                </>
            );
        }