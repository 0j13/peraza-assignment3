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
                    // const translatedText = 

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



            // const url ='https://api.mymemory.translated.net/get?q='

            return (
                <>
                    <section>
                        <h1>Translator</h1>
                        <h3>Type in a word or phrase to get the translation</h3>
                    </section>
                    <section className=''>
                        <div>
                            <label>English</label>
                            <textarea id='english' value={english} rows={5}></textarea>
                        </div>

                        <div>
                            <label>Ukrainian</label>
                            <textarea id='ukrainian' value={ukrainian} rows={5}></textarea>
                        </div>
                    </section>
                </>
            );
        }

        // const url = 'https://api.mymemory.translated.net/get?'



        // <div>
        //     {/* Title */}
        //     /* <section className='translation'>
        //         <h1>Translator</h1>
        //         <h3>Type in a word or phrase to get the translation</h3>
        //     </section>
        
        //     <section className=''>
        //         <textarea id='english' placeholder ='Translate from English to Ukranian' ></textarea>
        //     </section> */
        // </div>