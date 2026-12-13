// Import useState and LinearProgress Module
import { useState } from 'react';
import LinearProgress from '@mui/joy/LinearProgress';

// Import components
import Words from './Words.jsx';
import Sentences from './Sentences.jsx'; 

// Progress bar component
export default function Progress() {
    // Sets the progress to 0
    const [progress, setProgress] = useState(0);

    // Updates the amount shown by 50 each time

    return (
        <div>

            {/* Progress bar module */}
            <section className='progress'>
                {/* Adds the LinearProgress module */}
                <LinearProgress determinate value={progress} className='progress-bar'/>

                {/* Shows the percent completed */}
                <p>{progress}% complete</p>
            </section>

            {/* Adds Words.jsx and Sentences.jsx */}
            <section>
                {/* When any of the four elements are clicked, the progress bar only moves up by 50 */}
                <Words onComplete={() => setProgress((value) => Math.min(value + 50))} />

                {/* When any of the three elements are clicked, the progress bar only moves up by 50 */}
                <Sentences onComplete={() => setProgress((value) => Math.min(value + 50))} />
            </section>

        </div>
    );
}