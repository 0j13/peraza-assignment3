// Import routes
import { Routes, Route, NavLink } from 'react-router';

// Import page components
import Home from './pages/Home.jsx';
import Lesson from './pages/Lesson.jsx';
import Translator from './pages/Translator.jsx';

// App function
function App() {
  return (
    <>
      <main>
        {/* Routes for each page */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lesson" element={<Lesson />} />
          <Route path="/translator" element={<Translator />} />
        </Routes>
      </main>
    </>
  );
}

export default App;