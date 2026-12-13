import { useState, useRef, useEffect } from 'react';

export default function Gallery({ vosClicked, onBryceTripleClick }) {
  const [bryceGlitched, setBryceGlitched] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const clickTimerRef = useRef(null);
  const resetTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      clearTimeout(clickTimerRef.current);
      clearTimeout(resetTimerRef.current);
    };
  }, []);

  const handleBryceClick = () => {
    clearTimeout(clickTimerRef.current);

    setClickCount((prev) => {
      const nextCount = prev + 1;

      if (nextCount === 3) {
        onBryceTripleClick();

        clearTimeout(resetTimerRef.current);
        setBryceGlitched(true);

        const randomDelay = Math.floor(Math.random() * (3000 - 1000 + 1)) + 1000;
        resetTimerRef.current = setTimeout(() => {
          setBryceGlitched(false);
        }, randomDelay);

        return 0; // Resetujemy stan licznika po 3. kliknięciu
      }

      // Jeśli nie było 3 kliknięć w ciągu 800 ms, zerujemy licznik
      clickTimerRef.current = setTimeout(() => {
        setClickCount(0);
      }, 800);

      return nextCount;
    });
  };

  return (
    <section>
      <h2>Poznaj ludzi, którzy tworzą naszą agencję</h2>

      <div className="agenci-grid">
        <article>
          <img
            src={`${import.meta.env.BASE_URL}Zdjecia_agentow/Magnificent_Curtis_Infobox_CPRED.webp`}
            alt="Magnificent Curtis"
          />
          <h3>Magnificent Curtis</h3>
          <p>
            <strong>Stanowisko:</strong> Dyrektor Netwatch
          </p>
          <p>
            Założył wydział Netwatch w Pacifice, po czym swoją ciężką pracą przy zwalczaniu
            cyberprzestępczości wspiął się na szyt Netwatch, jest jego główną twarzą od{' '}
            {vosClicked ? '00420' : '2045'}
          </p>
        </article>

        <article>
          <img
            src={`${import.meta.env.BASE_URL}Zdjecia_agentow/Bryce_Mosley_Infobox_CP2077.webp`}
            alt="Agent Bryce Mosley"
            onClick={handleBryceClick}
            style={{ cursor: 'pointer' }}
          />
          <h3>Bryce Mosley</h3>
          <p>
            <strong>Stanowisko:</strong> Netrunner
          </p>
          {bryceGlitched ? (
            <p
              style={{
                color: '#90ee90',
                fontFamily: "'JetBrains Mono', monospace",
                fontWeight: 'bold',
              }}
            >
              00006 00181 00051
            </p>
          ) : (
            <p>Aktualny obszar działania: Night City, Pacifica</p>
          )}
        </article>

        <article>
          <img src={`${import.meta.env.BASE_URL}Zdjecia_agentow/Alan_Noel.webp`}
          alt="Agent Alan Noel"
          />
          <h3>Alan Noel</h3>
          <p>
            <strong>Stanowisko:</strong> Netrunner
          </p>
          <p>Aktualny obszar działania: Dogtown</p>
        </article>
      </div>
    </section>
  );
}