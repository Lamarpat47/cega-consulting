import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Accueil from './pages/Accueil';
import Apropos from './pages/Apropos';
import Expertise from './pages/Expertise';
import Approche from './pages/Approche';
import Contact from './pages/Contact';

export function App() {
  const [currentPage, setCurrentPage] = useState<string>('accueil');

  const renderPage = () => {
    switch (currentPage) {
      case 'accueil':
        return <Accueil setCurrentPage={setCurrentPage} />;
      case 'apropos':
        return <Apropos />;
      case 'expertise':
        return <Expertise />;
      case 'approche':
        return <Approche />;
      case 'contact':
        return <Contact />;
      default:
        return <Accueil setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-white text-gray-900 font-sans">
        <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
        <main className="grow">{renderPage()}</main>
        <Footer setCurrentPage={setCurrentPage} />
      </div>
    </LanguageProvider>
  );
}

export default App;