import { NavLink } from "react-router";

export default function Footer() {
    return (
        <>
            <footer>
                <NavLink to="/" class='link'><h1>Lingo</h1></NavLink>
                <section>
                    <NavLink to="/lesson" class='link'><p>Start Lessons</p></NavLink>
                    <NavLink to="/translator" class='box'><p>Translator</p></NavLink>
                </section>
                <p>©2026 Lingo. All rights reserved.</p>
            </footer>
        </>
    );
}
