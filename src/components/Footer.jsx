import { useState, useEffect } from 'react';

export default function Footer({ currentPage, onVosClick, bryceTripleClicked }) {
  const [highlightVos, setHighlightVos] = useState(false);
  const [footerCyclePhase, setFooterCyclePhase] = useState(0); // 0: ostrzeżenie, 1: kody

  useEffect(() => {
    if (!bryceTripleClicked) return;

    const interval = setInterval(() => {
      setFooterCyclePhase((prev) => (prev === 0 ? 1 : 0));
    }, 3000);

    return () => clearInterval(interval);
  }, [bryceTripleClicked]);

  const handleVosClick = () => {
    onVosClick();
    setHighlightVos(true);
    setTimeout(() => setHighlightVos(false), 300);
  };

  if (bryceTripleClicked && currentPage !== 'oferta') {
    return (
      <footer>
        <p style={{ color: '#0055ff', fontWeight: 'bold' }}>
          {footerCyclePhase === 0
            ? 'Nie ma znaczenia co mu powiesz. Nie ma znaczenia co planujesz zrobić. Nic nie zmienisz.'
            : '00091 00240 00270'}
        </p>
      </footer>
    );
  }

  return (
    <footer>
      <p>
        &copy; 2077 Netwatch.{' '}
        {currentPage === 'oferta' || currentPage === 'blackwall' ? (
          <span
            id="vos-videmus-btn"
            onClick={handleVosClick}
            style={{
              cursor: 'pointer',
              color: highlightVos ? 'var(--heading-color)' : undefined,
            }}
          >
            Vos Videmus
          </span>
        ) : (
          'Vos Videmus'
        )}
        .
      </p>
    </footer>
  );
}