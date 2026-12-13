// Import useState
import { useState } from "react"; 

// Array with objects for each sentence option
const sentences = [
    { id: 'sentence-1', answer: 'It is snowing.' },
    { id: 'sentence-2', answer: 'I am a student.' },
    { id: 'sentence-3', answer: 'I like to ski.' },
];

// Sentence component
// When completed, it refers to the value given to it in Progress.jsx
export default function Sentences({onComplete}) {
    const [counted, setCounted] = useState(false);
    const [selectedId, setSelectedId] = useState(null);

    return (
        <div>
            <section className='q-2'>

                {/* Question title */}
                <div className="lesson">
                    <p>Question 2</p>
                    <h3>Я студент.</h3>
                </div>

                {/* Sentence cards */}
                <div className='sentences'>

                    {/* For each sentence, a card is made */}
                    {sentences.map((sentence) => (
                        <button type='button' 

                        // Calls the sentence.id 
                        key={sentence.id} 

                        // Only one button can be selected at once 
                        className={`sentence ${selectedId === sentence.id ? "selected" : ""}`}
                        aria-pressed={selectedId === sentence.id}
                        onClick={() => {
                            setSelectedId(sentence.id);

                            if (!counted) {
                                setCounted(true);
                                onComplete();
                            }

                        }}>

                            {/* For each array, a sentence is added */}
                            <p>{sentence.answer}</p>

                        </button>
                    ))}
                </div>
            </section>

            {/* Submit button */}
            <section className='submit'>
                <button type='button' src='#'>Submit</button>
            </section>
        </div>
    );
}