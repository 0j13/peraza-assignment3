import pear from '../assets/pear.png';
import apple from '../assets/apple.png';
import orange from '../assets/orange.png';
import strawberry from '../assets/strawberry.png';

import { useState } from "react"; 

const words = [
    { id: 'word-1', answer: 'Pear', image: pear },
    { id: 'word-2', answer: 'Apple', image: apple },
    { id: 'word-3', answer: 'Orange', image: orange },
    { id: 'word-4', answer: 'Strawberry', image: strawberry },
];

export default function Words() {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <div>
            <section className='q-2'>
                <div className="lesson">
                    <h1>Lesson 1</h1>
                    <p>Question 1</p>
                    <h3>полуниця</h3>
                </div>
                
                <div className='words'>
                    {words.map((word) => (
                        <button type='button' 
                        key={word.id} 
                        className={`word ${selectedId === word.id ? "selected" : ""}`}
                        aria-pressed={selectedId === word.id}
                        onClick={() => setSelectedId(word.id)}>
                            <img src={word.image} alt={`${word.title}`} />
                            <p>{word.answer}</p>

                        </button>
                    ))}
                </div>
            </section>
        </div>
    );
}