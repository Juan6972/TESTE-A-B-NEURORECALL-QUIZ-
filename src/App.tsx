import { useCallback, useMemo, useState } from 'react';
import VturbPlayer from '@/VturbPlayer';
import { captureTracking, buildCheckoutUrl, trackHomeMetaEvent } from '@/tracking';
import {
  Headphones,
  Menu,
} from '@/Icons';

import OfferSection from '@/OfferSection';

const trackVideoStart = () => {
  document.dispatchEvent(new Event('memovance:video-play'));
  trackHomeMetaEvent('VideoStart');
};

const navItems = ['CNN Headlines', 'CNN Shorts', 'TV Shows A-Z', 'CNN 10', 'TV Schedule'];

function CnnMark() {
  return <span className="cnn-mark" aria-label="CNN">CNN</span>;
}

const PITCH_SECONDS = 46 * 60;

function App() {
  const [pitchReached, setPitchReached] = useState(false);
  const revealOfferAtPitch = useCallback((time: number) => {
    if (time >= PITCH_SECONDS) setPitchReached(true);
  }, []);
  const previewOffer = typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('preview') === 'pitch-cta';
  const offerVisible = pitchReached || previewOffer;
  const tracking = useMemo(() => typeof window === 'undefined' ? {} : captureTracking(), []);

  const checkoutLinks = useMemo(() => ({
    two: buildCheckoutUrl('https://www.paggins.com/checkout/3d56ba33-c50b-4db4-a132-517f759667d1?aff=CLICKP09B6', tracking),
    six: buildCheckoutUrl('https://www.paggins.com/checkout/953efb33-438c-4976-9b1d-f7fba8c577bf?aff=CLICKP09B6', tracking),
    three: buildCheckoutUrl('https://www.paggins.com/checkout/a895ac5a-1fff-4006-a8e9-2aca5704f768?aff=CLICKP09B6', tracking),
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
        <section className="watch-section">
          <header className="article-header">
            <div className="article-kicker">REPORT:</div>
            <h1>The "Aspen Blackout": How the Most Famous News Anchor Reversed Her Own Memory Loss</h1>
            <p>After forgetting what year it was during a trip, Katie Couric found relief in a 13-second at-home protocol that cleared her brain fog in days.</p>
          </header>
          {offerVisible && <a className="pitch-claim-cta" href="#kit-6-frascos">CLAIM MY BOTTLES NOW</a>}
          <div className="player vturb-player-frame" role="region" aria-label="VTurb video player">
            <VturbPlayer onPlaybackStart={trackVideoStart} onProgress={revealOfferAtPitch} />
          </div>
        </section>

        <div id="oferta-escondida" className={offerVisible ? "offer-section is-visible" : "offer-section"} hidden={!offerVisible}>
          <OfferSection checkoutLinks={checkoutLinks} />
        </div>
      </main>
    </div>
  );
}

export default App;
