import { useState } from 'react';
import Header from './components/Header';
import Gallery from './components/Gallery';
import ContentSection from './components/ContentSection';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('index');
  const [vosClicked, setVosClicked] = useState(
    () => localStorage.getItem('netwatch_vos_clicked') === 'true'
  );
  const [bryceTripleClicked, setBryceTripleClicked] = useState(
    () => localStorage.getItem('netwatch_bryce_triple_clicked') === 'true'
  );

  const handleVosClick = () => {
    localStorage.setItem('netwatch_vos_clicked', 'true');
    setVosClicked(true);
  };

  const handleBryceTripleClick = () => {
    localStorage.setItem('netwatch_bryce_triple_clicked', 'true');
    setBryceTripleClicked(true);
  };

  return (
    <div className={currentPage === 'blackwall' ? 'blackwall-layout' : ''}>
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        vosClicked={vosClicked}
      />

      <main>
        {currentPage === 'agenci' ? (
          <Gallery
            vosClicked={vosClicked}
            onBryceTripleClick={handleBryceTripleClick}
          />
        ) : (
          <ContentSection currentPage={currentPage} vosClicked={vosClicked} />
        )}
      </main>

      <Footer
        currentPage={currentPage}
        onVosClick={handleVosClick}
        bryceTripleClicked={bryceTripleClicked}
      />
    </div>
  );
}