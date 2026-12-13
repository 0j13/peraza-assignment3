import { NavLink } from "react-router";
import { useState } from "react";

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <header className='nav'>
                <button type='button'>
                    ☰
                </button>

                <div className='menu'>
                    <section className='header'>
                        <NavLink to="/" className='link'>Talkie</NavLink>
                        <NavLink to="/lesson" className='link'>Start Lessons</NavLink>
                    </section>

                    <section className='button'>
                        <NavLink to="/translator">Translator</NavLink>
                    </section>
                </div>
            </header>
        </>
    );
}