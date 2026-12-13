// Import NavLink and useState
import { NavLink } from "react-router";
import { useState } from "react";

// Header component
export default function Header() {
    return (
        <>
            <header>
                <nav className='menu'>

                    {/* Link to Home.jsx and Lesson.jsx */}
                    <section className='header'>
                        <NavLink to="/" className='link'>Talkie</NavLink>
                        <NavLink to="/lesson" className='link'>Start Lessons</NavLink>
                    </section>

                    {/* Link to Translator.jsx */}
                    <section className='button'>
                        <NavLink to="/translator">Translator</NavLink>
                    </section>

                </nav>     
            </header>
        </>
    );
}