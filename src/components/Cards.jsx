// Import Routes
import { Routes, Route, NavLink } from 'react-router';

// Component for Lesson.jsx 
export default function Cards() {
    return (
        <div className="cards">
            <h2>Lessons</h2>

            {/* Link to the page */}
            <NavLink to="/lesson">
                <div className="grid clickable">
                    <p>Lesson 1</p>
                </div>
            </NavLink>

            {/* Cards showing unavailable lessons */}
            <div className="grid unavailable">
                <p>Lesson 2</p>
            </div>
            <div className="grid unavailable">
                <p>Lesson 3</p>
            </div>
            <div className="grid unavailable">
                <p>Lesson 4</p>
            </div>
        </div>
    );
}