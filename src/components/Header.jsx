import { NavLink } from "react-router";

export default function Header() {
    return (
        <>
        <header className='nav'>
            <section>
                <NavLink to="/" class='link'>Lingo</NavLink>
                <NavLink to="/lesson" class='link'>Start Lessons</NavLink>
            </section>

            <section className='button'>
                <NavLink to="/translator">Translator</NavLink>
            </section>
        </header>
        </>
    );
}

    //   <nav>
    //     <NavLink to="/">Home</NavLink>
    //     <NavLink to="/lesson">Start Lessons</NavLink>
    //     <NavLink to="/translator">Translator</NavLink>
    //   </nav>