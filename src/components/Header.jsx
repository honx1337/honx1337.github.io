import { useState, useEffect } from 'react';
import Navigation from './Navigation';

export default function Header({ currentPage, setCurrentPage, vosClicked }) {
  const [timeStr, setTimeStr] = useState('00:00:00.000');

  useEffect(() => {
    let animationFrameId;

    const updateClock = () => {
      const now = new Date();
      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      const milliseconds = String(now.getMilliseconds()).padStart(3, '0');

      setTimeStr(`CZAS: ${hours}:${minutes}:${seconds}.${milliseconds}`);
      animationFrameId = requestAnimationFrame(updateClock);
    };

    animationFrameId = requestAnimationFrame(updateClock);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <header>
      <div className="brand-container">
        <img src="NetWatch_Logo_CP2077.webp" alt="Netwatch - Vos Videmus" />
        <div className="brand-text">
          <h1>Netwatch</h1>
          <p>Vos Videmus</p>
          <div id="clock">{timeStr}</div>
          {vosClicked && currentPage === 'index' && (
            <div
              id="code-00255"
              style={{
                fontSize: '0.8rem',
                color: 'var(--heading-color)',
                letterSpacing: '2px',
                marginTop: '3px',
                textShadow: '0 0 5px rgba(243, 230, 0, 0.7)',
              }}
            >
              00255
            </div>
          )}
        </div>
      </div>

      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        vosClicked={vosClicked}
      />
    </header>
  );
}