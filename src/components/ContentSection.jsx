import { useState, useEffect, useRef } from 'react';

const ORIGINAL_MANIFEST = `The first Net was supposed save us. It would serve as a platform for those without a voice. It would offer unlimited knowledge to those who hungered for it. It would bring a fractured humanity closer together than ever before in our history. But these hopes were hollow. False.

The Net spread its tendrils around the globe faster than anyone could have predicted. Before anyone could even consider the full range of consequences. This "information superhighway" turned out to be our path straight to hell. We were robbed of our privacy, deprived of our free will, stripped of our dignity.

It was supposed to save us, but now even the Net itself cannot be saved. It was molded by the corps, with sharp edges, spikes and traps at every corner. Think of the Net as a stream of water that flows gently into our minds... before freezing, swelling, and destroying us from the inside out. But remember this about ice – as hard as it may be, it's surprisingly brittle. One well-placed strike and it shatters into a million tiny pieces. Watch out today and you'll see just what I mean.`;

const SCRAMBLE_KEY = 'netwatch_datakrash_scrambled';
const TARGET_CODES = ['00255', '00006', '00181', '00051', '00091', '00240', '00270', '00420'];

export default function ContentSection({ currentPage, vosClicked }) {
  // --- Stan dla strony DATAKRASH (Scrambler) ---
  const [manifestText, setManifestText] = useState(
    () => localStorage.getItem(SCRAMBLE_KEY) || ORIGINAL_MANIFEST
  );
  const scrambleIntervalRef = useRef(null);

  // --- Stany dla strony BLACKWALL ---
  const [stripes, setStripes] = useState([]);
  const [step, setStep] = useState('login'); // 'login' | 'sequence' | 'breached'
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);
  const [seqCodes, setSeqCodes] = useState(Array(8).fill(''));
  const [seqError, setSeqError] = useState(false);

  // Efekt scramblera
  const startScrambler = () => {
    if (scrambleIntervalRef.current) return;
    const specialChars = '!@#$%^&*';

    scrambleIntervalRef.current = setInterval(() => {
      setManifestText((prev) => {
        const availableIndices = [];
        for (let i = 0; i < prev.length; i++) {
          const char = prev[i];
          if (char.trim() !== '' && !specialChars.includes(char)) {
            availableIndices.push(i);
          }
        }

        if (availableIndices.length === 0) {
          clearInterval(scrambleIntervalRef.current);
          scrambleIntervalRef.current = null;
          return prev;
        }

        const randomIndex =
          availableIndices[Math.floor(Math.random() * availableIndices.length)];
        const randomSpecialChar =
          specialChars[Math.floor(Math.random() * specialChars.length)];

        const updated =
          prev.substring(0, randomIndex) +
          randomSpecialChar +
          prev.substring(randomIndex + 1);
        localStorage.setItem(SCRAMBLE_KEY, updated);
        return updated;
      });
    }, 50);
  };

  const stopDeScrambler = () => {
    if (scrambleIntervalRef.current) {
      clearInterval(scrambleIntervalRef.current);
      scrambleIntervalRef.current = null;
    }
    setManifestText(ORIGINAL_MANIFEST);
    localStorage.removeItem(SCRAMBLE_KEY);
  };

  useEffect(() => {
    return () => clearInterval(scrambleIntervalRef.current);
  }, []);

  // Efekt generowania czerwonych pasków Blackwalla
  useEffect(() => {
    if (currentPage !== 'blackwall' || step === 'breached') {
      setStripes([]);
      return;
    }

    const generateStripes = () => {
      const count = Math.floor(Math.random() * (99 - 18 + 1)) + 18;
      const newStripes = Array.from({ length: count }, (_, idx) => {
        const heightPercent = Math.floor(Math.random() * (90 - 10 + 1)) + 10;
        const topPercent = Math.floor(Math.random() * (100 - heightPercent));
        const leftPercent = Math.random() * 98;
        return {
          id: idx,
          height: `${heightPercent}vh`,
          top: `${topPercent}vh`,
          left: `${leftPercent}%`,
          animationDelay: `${Math.random() * 0.5}s`,
          animationDuration: `${0.03 + Math.random() * 0.08}s`,
        };
      });
      setStripes(newStripes);
    };

    generateStripes();
    const interval = setInterval(generateStripes, 50);
    return () => clearInterval(interval);
  }, [currentPage, step]);

  // Obsługa logowania do Blackwalla
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const validPasswords = ['ff06b5', 'ff:06:b5', 'FF06B5', 'FF:06:B5'];
    if (username.trim() === 'Alt' && validPasswords.includes(password.trim())) {
      setLoginError(false);
      setStep('sequence');
    } else {
      setLoginError(true);
    }
  };

  // Obsługa weryfikacji 8 kodów
  const handleVerifySequence = () => {
    const sortedUser = [...seqCodes.map((c) => c.trim())].sort();
    const sortedTarget = [...TARGET_CODES].sort();
    if (JSON.stringify(sortedUser) === JSON.stringify(sortedTarget)) {
      setSeqError(false);
      setStep('breached');
    } else {
      setSeqError(true);
    }
  };

  // --- WIDOK 1: STRONA GŁÓWNA (index.html) ---
  if (currentPage === 'index') {
    return (
      <>
        <section>
          <h2>Kim jesteśmy?</h2>
          <p>
            Netwatch to międzynarodowa organizacja zajmująca się pilnowaniem sieci, pochodząca z
            Londynu. Początkowym celem Netwatch była prewencja nielegalnej aktywności w Necie, ale
            po DATAKRASH, zajmuje się powstrzymywaniem wrogich AI przed wydostaniem się ze starej
            sieci.
          </p>
        </section>

        <section>
          <h2>Krótka historia</h2>
          <ul>
            <li>1991 - Założenie Netwatch</li>
            <li>2013 - Zdobycie globalnego czarteru dzięki lobbowaniu EC na ONZ</li>
            <li>
              2024 - upadek sieci przez wypuszczenie przez Rache Bartmossa malware'u o nazwie
              R.A.B.I.D.S.
            </li>
            <li>2025 - Netwatch oficjalnie deklaruje sieć jako niezdatną do użytku</li>
            <li>
              2030-2040 - Netwatch we współpracy ze Sztuczną Inteligencją odbudowuje sieć, za
              pomocą budowy CitiNetsów (lokalne VPN w odzyskanych miastach) i budują BlackWalla -
              zaawansowany firewall powstrzymujący ruch sieciowy pomiędzy starą siecią, a nową
              siecią
            </li>
            <li>
              2077 - Od momentu zbudowania BlackWalla do dzisiaj zajmujemy się utrzymaniem go i
              powstrzymywaniem każdego netrunnera próbującego się przez niego przebić
              <span
                id="hidden-alt"
                style={{
                  opacity: vosClicked ? 1 : 0.1,
                  marginLeft: '5px',
                  color: '#ff06b5',
                  textShadow: vosClicked ? '0 0 8px rgba(255, 6, 181, 0.6)' : 'none',
                  transition: 'opacity 0.3s',
                }}
              >
                Alt
              </span>
            </li>
          </ul>
        </section>
      </>
    );
  }

  // --- WIDOK 2: O DATAKRASH (historia.html) ---
  if (currentPage === 'historia') {
    return (
      <section>
        <h2>DATAKRASH: Upadek pierwszej sieci</h2>
        <h3>Rozdział 1: Apokalipsa</h3>
        <p>
          Na imię miał Rache Bartmoss. Każdy wie KTO zniszczył pierwszą sieć. Pytanie brzmi: CZEMU.
          Netwatch uznało go za przestępcę, a media za szaleńca. Czy mają rację? To już Ty osądź.
          Poniżej jest wcześniej nieopublikowany list, który Bartmoss wysłał tuż przed wysłaniem
          R.A.B.I.D.S. Dlaczego dopiero teraz ten dokument wypłynął? Cóż... Ktoś nie chciał, byś Ty,
          mój drogi czytelniku, kiedykolwiek go ujrzał. Tym bardziej powinieneś go zgłębić.
        </p>
        <ul>
          <li>
            <b
              onClick={stopDeScrambler}
              style={{ cursor: 'pointer', userSelect: 'none' }}
              title="Kliknij, aby przywrócić oryginalny tekst (deScrambler)"
            >
              Maria Jimenez
            </b>
          </li>
        </ul>
        <blockquote style={{ whiteSpace: 'pre-line' }}>{manifestText}</blockquote>
        <ul>
          <li>
            <b
              onClick={startScrambler}
              style={{ cursor: 'pointer', userSelect: 'none' }}
              title="Kliknij, aby uruchomić scrambler"
            >
              Rache Bartmoss
            </b>
          </li>
        </ul>
      </section>
    );
  }

  // --- WIDOK 3: SZUKASZ PRACY? (oferta.html) ---
  if (currentPage === 'oferta') {
    return (
      <>
        <section>
          <h1>Chcesz zmiany kariery? Dołącz do nas!</h1>
          <p>
            Polowanie na złowrogich netrunnerów, walka z daemonami, odbudowa Amerykańskiej sieci –
            to tylko część codziennych wyzwań z którymi zmagają się agenci specjalni Netwatch. Jeśli
            wolałbyś stracić oczy niż stracić swój deck, Jeśli spotkanie Mephistophelesa to dla
            Ciebie nic nowego, to może jest to czas na dołączenie do naszych szeregów!
          </p>
        </section>

        <section>
          <h2>Oto obowiązki agenta Netwatch</h2>
          <ul>
            <li>
              <strong>Patrolowanie wszystkich publicznych poziomów dostępu Sieci</strong>
            </li>
            <li>
              <strong>Namierzanie i eksterminacja nielegalnej działalności netrunnerów</strong>
            </li>
            <li>
              <strong>Polowanie na niebezpieczne, zbuntowane SI</strong>
            </li>
            <li>
              <strong>
                Eksplotowanie i neutralizacjia zagrożeń w najstarszych częściach Głębokiej Sieci
              </strong>
            </li>
            <li>
              <strong>Zapobieganie ruchu ludzi i SI przez Blackwalla</strong>
            </li>
            <li>
              <strong>Wspomaganie ekspansji bezpiecznego netspace do publicznego użytku</strong>
            </li>
          </ul>
        </section>

        <section>
          <h3>Dzięki Netwatch</h3>
          <blockquote>
            <p>
              tysiące ludzi może bezpiecznie korzystać z zatwierdzonych wyszukiwarek i innych usług
              sieciowych bez strachu przed zostaniem kolejną ofiarą zagrożeń ze strony złowrogich
              daemonów. Przez 24h w dniu, przez 365 dni w roku, służymy wiernie by wyeliminować
              skorumpowane forty danych, zabezpieczamy nasze informacje i aresztujemy niebezpieczncyh
              cyberprzestępców.
            </p>
          </blockquote>
        </section>

        <section>
          <h2>Uważasz, że podołasz?</h2>
          <h1>
            <a href="https://store.steampowered.com/app/1091500/Cyberpunk_2077/">
              Aplikuj już dzisiaj!
            </a>
          </h1>
        </section>
      </>
    );
  }

  // --- WIDOK 4: STREFA TAJNA (blackwall.html) ---
  return (
    <div className="blackwall-main-wrapper">
      {step !== 'breached' && (
        <div className="blackwall-overlay">
          <div className="edge-artifacts" />
          <div className="stripes-container">
            {stripes.map((s) => (
              <div
                key={s.id}
                className="vertical-stripe"
                style={{
                  height: s.height,
                  top: s.top,
                  left: s.left,
                  animationDelay: s.animationDelay,
                  animationDuration: s.animationDuration,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className={`login-card ${step === 'breached' ? 'breached-card' : ''}`}>
        {step === 'login' && (
          <form onSubmit={handleLoginSubmit}>
            <div className="input-group">
              <input
                type="text"
                autoComplete="off"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="input-group">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn-cyber">
              Autoryzuj Dostęp
            </button>
            {loginError && (
              <div className="error-msg" style={{ display: 'block' }}>
                ODMOWA DOSTĘPU: BŁĘDNY LOGIN LUB HASŁO
              </div>
            )}
          </form>
        )}

        {step === 'sequence' && (
          <div>
            <h2>Autoryzacja Sekwencji</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-color)', marginBottom: '15px' }}>
              Wprowadź 8 kodów dostępu w dowolnej kolejności:
            </p>
            <div className="sequence-grid">
              {seqCodes.map((code, idx) => (
                <input
                  key={idx}
                  type="text"
                  className="seq-input"
                  maxLength={5}
                  placeholder="00000"
                  value={code}
                  onChange={(e) => {
                    const updated = [...seqCodes];
                    updated[idx] = e.target.value;
                    setSeqCodes(updated);
                  }}
                />
              ))}
            </div>
            <button type="button" className="btn-cyber" onClick={handleVerifySequence}>
              Weryfikuj Kod
            </button>
            {seqError && (
              <div className="error-msg" style={{ display: 'block' }}>
                NIEPOPRAWNE KODY SEKWENCJI!
              </div>
            )}
          </div>
        )}

        {step === 'breached' && (
            <>
              <h2
                style={{
                  color: '#00ff66',
                  borderColor: '#00ff66',
                  textShadow: '0 0 10px rgba(0,255,102,0.6)',
                }}
              >
                BLACKWALL REACHED
              </h2>
              <div className="video-responsive-wrapper">
                <iframe
                  src="https://www.youtube.com/embed/7MR49w84OHY?autoplay=1"
                  title="Blackwall Reached"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              <p
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  color: '#55ead4',
                  fontSize: '0.95rem',
                  lineHeight: 1.5,
                  textShadow: '0 0 5px rgba(85,234,212,0.5)',
                  marginBottom: 0,
                }}
              >
                Gratuluję.
              </p>
            </>
          )}
        </div>
    </div>
  );
}