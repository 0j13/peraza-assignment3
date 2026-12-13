// Import components
import Header from "../components/Header.jsx";
import Title from "../components/Title.jsx";
import Language from "../components/Language.jsx";
import Footer from "../components/Footer.jsx";
import Cards from "../components/Cards.jsx";

// Home page component
export default function Home() {
    return (
        <>
            <Header />
            <Title />
            <Language />
            <Cards />
            <Footer />
        </>
    );
}