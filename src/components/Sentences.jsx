import { useState } from "react"; 

const sentences = [
    { id: 'sentence-1', answer: 'It is snowing.' },
    { id: 'sentence-2', answer: 'I am a student.' },
    { id: 'sentence-3', answer: 'I like to ski.' },
];

export default function Sentences() {
    const [selectedId, setSelectedId] = useState(null);

    return (
        <div>
            <section className='q-2'>
                <div className="lesson">
                    <p>Question 2</p>
                    <h3>Я студент.</h3>
                </div>
                <div className='sentences'>
                    {sentences.map((sentence) => (
                        <button type='button' 
                        key={sentence.id} 
                        className={`sentence ${selectedId === sentence.id ? "selected" : ""}`}
                        aria-pressed={selectedId === sentence.id}
                        onClick={() => setSelectedId(sentence.id)}>

                            <p>{sentence.answer}</p>

                        </button>
                    ))}
                </div>
            </section>
            <section className='submit'>
                <button type='button' src='#'>Submit</button>
            </section>
        </div>
    );
}