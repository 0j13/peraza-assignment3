import ukraine from '../assets/ukraine.png';
import italy from '../assets/italy.png';
import france from '../assets/france.png';

import { useState } from 'react';

const languages = [
    { id: 'lang-1', image: ukraine, text: 'Ukrainian' },
    { id: 'lang-2', image: italy, text: 'Italian' },
    { id: 'lang-3', image: france, text: 'French' },
];

export default function Language() {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <div className='language'>
            <section>
                <h2>Choose a language</h2>
                <p>Select a language to start learning</p>
            </section>

            <section className='grid'>
                {languages.map((language) => (
                    <button 
                    type='button' 
                    key={language.id} 
                    className={`language ${selectedId === language.id ? "selected" : ""}`}
                    aria-pressed={selectedId === language.id}
                    onClick={() => setSelectedId(language.id)}>

                        <img src={language.image} alt={`${language.title} flag`} />
                        <p>{language.text}</p>
                        
                    </button>
                ))}
            </section>
        </div>
    );
}