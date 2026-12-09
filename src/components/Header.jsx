import { NavLink } from "react-router";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header className='nav'>
                <button type='button' onClick={() => setIsOpen(!isOpen)} arial-explanded={isOpen} arial-label='Toggle menu'>
                    ☰
                </button>

                {isOpen && (
                    <div class='menu'>
                        <section className='header'>
                            <NavLink to="/" className='link' onClick={() => setIsOpen(false)}>Talkie</NavLink>
                            <NavLink to="/lesson" className='link' onClick={() => setIsOpen(false)}>Start Lessons</NavLink>
                        </section>

                        <section className='button'>
                            <NavLink to="/translator" onClick={() => setIsOpen(false)}>Translator</NavLink>
                        </section>
                    </div>
                )}
            </header>
        </>
    );
}

    //   <nav>
    //     <NavLink to="/">Home</NavLink>
    //     <NavLink to="/lesson">Start Lessons</NavLink>
    //     <NavLink to="/translator">Translator</NavLink>
    //   </nav>