import { useState } from 'react';
import LinearProgress from 'mui/joy/LinearProgress';

// Import components
import Words from './Words.jsx';
import Sentences from './Sentences.jsx'; 

// Progress bar component
export default function Progress() {
    const [clicked, setClicked] = useState([false, false, false, false]);

    // Updates the amount shown by 50 each time
    const progress = clicked.length * 50;

    return (
        <>
            <LinearProgress />
            <p>{progress}% complete</p>

        </>
    );
}