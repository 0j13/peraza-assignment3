// Import NavLink
import { NavLink } from "react-router";

// Footer component
export default function Footer() {
    return (
        <>
            <footer>
                {/* Link to Home.jsx */}
                <NavLink to="/" className='link'><h1>Talkie</h1></NavLink>
                
                {/* Link to Lesson.jsx and Translator.jsx*/}
                <section>
                    <NavLink to="/lesson" className='link'><h3>Start Lessons</h3></NavLink>
                    <NavLink to="/translator" className='box'><h3>Translator</h3></NavLink>
                </section>

                <p>©2026 Talkie. All rights reserved.</p>
            </footer>
        </>
    );
}
