import { useCallback, useMemo } from 'react';
import VturbPlayer from '@/VturbPlayer';
import { captureTracking, buildCheckoutUrl } from '@/tracking';
import {
  Headphones,
  Menu,
} from '@/Icons';

import OfferSection from '@/OfferSection';

const navItems = ['CNN Headlines', 'CNN Shorts', 'TV Shows A-Z', 'CNN 10', 'TV Schedule'];

function CnnMark() {
  return <span className="cnn-mark" aria-label="CNN">CNN</span>;
}

function App() {
  const ignoreVideoProgress = useCallback((_time: number) => {}, []);
  const tracking = useMemo(() => typeof window === 'undefined' ? {} : captureTracking(), []);

  const checkoutLinks = useMemo(() => ({
    two: buildCheckoutUrl('https://www.jvzoo.com/b/117515/446317/99?aid=3640757', tracking),
    six: buildCheckoutUrl('https://www.jvzoo.com/b/117515/446321/99?aid=3640757', tracking),
    three: buildCheckoutUrl('https://www.jvzoo.com/b/117515/446319/99?aid=3640757', tracking),
  }), [tracking]);

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-button menu-button" aria-label="Open menu"><Menu size={22} /></button>
          <a className="brand" href="#top" aria-label="CNN Watch home"><CnnMark /><span>Watch</span></a>
          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => <a href={`#${item.toLowerCase().replace(/\s+/g, '-')}`} key={item}>{item}</a>)}
          </nav>
          <div className="header-actions">
            <button className="listen-button"><Headphones size={17} /> <span>Listen</span></button>
            <button className="signin-button">Sign in</button>
          </div>
        </div>
      </header>

      <main id="top">
        <div id="oferta-escondida" className="offer-section is-visible" aria-hidden="false">
          <OfferSection checkoutLinks={checkoutLinks} />
        </div>

        <section className="watch-section">
          <header className="article-header">
            <div className="article-kicker">REPORT:</div>
            <h1>The "Aspen Blackout": How the Most Famous News Anchor Reversed Her Own Memory Loss</h1>
            <p>After forgetting what year it was during a trip, Katie Couric found relief in a 13-second at-home protocol that cleared her brain fog in days.</p>
          </header>
          <div className="player vturb-player-frame" role="region" aria-label="VTurb video player">
            <VturbPlayer onProgress={ignoreVideoProgress} />
          </div>
        </section>

      </main>
    </div>
  );
}

export default App;
