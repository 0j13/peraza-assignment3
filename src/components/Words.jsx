// Import images
import pear from '../assets/pear.png';
import apple from '../assets/apple.png';
import orange from '../assets/orange.png';
import strawberry from '../assets/strawberry.png';

// Import useState
import { useState } from "react"; 

// Array with objects for each word option
const words = [
    { id: 'word-1', answer: 'Pear', image: pear },
    { id: 'word-2', answer: 'Apple', image: apple },
    { id: 'word-3', answer: 'Orange', image: orange },
    { id: 'word-4', answer: 'Strawberry', image: strawberry },
];

// Word component
// When completed, it refers to the value given to it in Progress.jsx
export default function Words({onComplete}) {
    const [selectedId, setSelectedId] = useState(null);
    const [counted, setCounted] = useState(false);

    return (
        <div>
            <section className='q-2'>

                {/* Lesson 1 title */}
                <div className="lesson">
                    <h1>Lesson 1</h1>
                    <p>Question 1</p>
                    <h3>полуниця</h3>
                </div>
                
                {/* Word cards */}
                <div className='words'>

                    {/* For each word, a card is made */}
                    {words.map((word) => (
                        <button type='button' 

                        // Calls the word.id 
                        key={word.id} 

                        // Only one button can be selected at once 
                        className={`word ${selectedId === word.id ? "selected" : ""}`}
                        aria-pressed={selectedId === word.id}
                        onClick={() => {
                            setSelectedId(word.id);

                            if (!counted) {
                                setCounted(true);
                                onComplete();
                            }
                        }}>

                            {/* For each array, the image is added */}
                            <img src={word.image} alt={`${word.answer}`} />
                            
                            {/* For each array, the text is added */}
                            <p>{word.answer}</p>

                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}