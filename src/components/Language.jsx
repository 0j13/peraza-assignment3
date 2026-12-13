// Import images
import ukraine from '../assets/ukraine.png';
import italy from '../assets/italy.png';
import france from '../assets/france.png';

// Import useState
import { useState } from 'react';

// Array with objects for each language
const languages = [
    { id: 'lang-1', image: ukraine, text: 'Ukrainian' },
    { id: 'lang-2', image: italy, text: 'Italian' },
    { id: 'lang-3', image: france, text: 'French' },
];

// Language component
export default function Language() {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <div className='language'>

            {/* Title */}
            <section>
                <h2>Choose a language</h2>
                <p>Select a language to start learning</p>
            </section>

            {/* Language cards */}
            <section className='grid'>

                {/* Creates a button for each language using the array */}
                {languages.map((language) => (
                    <button 
                    type='button'

                    // Calls the language.id 
                    key={language.id} 

                    // Only one button can be selected at once 
                    className={`language ${selectedId === language.id ? "selected" : ""}`}
                    aria-pressed={selectedId === language.id}
                    onClick={() => setSelectedId(language.id)}>

                        {/* For each array, the image is added */}
                        <img src={language.image} alt={`${language.title} flag`} />

                        {/* For each array, the text is added */}
                        <p>{language.text}</p>

                    </button>
                ))}
            </section>
        </div>
    );
}