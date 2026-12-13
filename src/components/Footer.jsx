import { NavLink } from "react-router";

export default function Footer() {
    return (
        <>
            <footer>
                <NavLink to="/" className='link'><h1>Talkie</h1></NavLink>
                <section>
                    <NavLink to="/lesson" className='link'><h3>Start Lessons</h3></NavLink>
                    <NavLink to="/translator" className='box'><h3>Translator</h3></NavLink>
                </section>
                <p>©2026 Talkie. All rights reserved.</p>
            </footer>
        </>
    );
}
