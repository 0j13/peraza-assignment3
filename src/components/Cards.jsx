import { Routes, Route, NavLink } from 'react-router';
// import Lesson from '..Lesson.jsx';

export default function Cards() {
    return (
        <div className="cards">
            <h2>Lessons</h2>

            <NavLink to="/lesson">
                <div className="grid clickable">
                    <p>Lesson 1</p>
                </div>
            </NavLink>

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