import React, { useEffect, useState } from 'react';

const getNewYear = () => new Date().getFullYear() + 1;

const getTimeLeft = (year) => {
  const difference = Math.max(0, new Date(year, 0, 1).getTime() - Date.now());

  return {
    days: Math.floor(difference / 86400000),
    hours: Math.floor((difference / 3600000) % 24),
    minutes: Math.floor((difference / 60000) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
};

const photoSlots = [
  { id: 'favorite', label: 'Our favorite moment', number: '01', shape: 'photo-large' },
  { id: 'little-things', label: 'The little things', number: '02', shape: 'photo-small' },
  { id: 'next-adventure', label: 'Our next adventure', number: '03', shape: 'photo-small' },
];

function App() {
  const [newYear] = useState(getNewYear);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(getNewYear()));
  const [letterOpen, setLetterOpen] = useState(false);
  const [wishCount, setWishCount] = useState(0);
  const [loveLevel, setLoveLevel] = useState(100);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft(newYear)), 1000);
    return () => window.clearInterval(timer);
  }, [newYear]);


  const sendWish = () => setWishCount((count) => count + 1);

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="A little love note, home">
          <span className="wordmark-heart">♥</span>
          <span>a little love note</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#moments">our moments</a>
          <a href="#letter">a note for you</a>
        </nav>
        <span className="header-date">DECEMBER 31 <span>·</span> {newYear - 1}</span>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> FOR MY FAVORITE PERSON</p>
          <h1>My favourite place in this world<br />will always be <span>by your side.</span></h1>
          <p className="hero-intro">
  <strong>Before midnight...</strong>
  <br /><br />
  <strong>As one year gently fades into another, I have just one wish...</strong>
  <br /><br />
  May I keep finding you in every tomorrow, loving you in every season, and choosing you in every lifetime.
  <br /><br />
  <strong>For every year is beautiful, simply because it has you. ❤️</strong>
</p>
          <div className="hero-actions">
            <button className="button button-primary" onClick={() => setLetterOpen(true)}>
              Open your little note <span aria-hidden="true">↗</span>
            </button>
            <a className="text-link" href="#moments">A look at us <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-signoff"><span className="signoff-heart">♡</span> made with all my love, just for you</div>
        </div>

        <div className="hero-art" aria-label="A place for a photo of the two of you">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="hero-sparkle sparkle-one" aria-hidden="true">✳</div>
          <div className="hero-sparkle sparkle-two" aria-hidden="true">✦</div>
          <label className="hero-photo">
            <img src="/photos/ourphoto1.jpeg" alt="You and your favorite person" />
            
          </label>
          <div className="photo-caption"><span>YOU + ME</span><span>always, in every year</span></div>
          <div className="floating-note"><span aria-hidden="true">♥</span> my person</div>
        </div>
      </section>

      <section className="countdown-band" aria-label={`Countdown to ${newYear}`}>
        <div className="countdown-copy">
          <span className="countdown-heart" aria-hidden="true">♡</span>
          <div>
            <p className="eyebrow">A BRAND NEW CHAPTER</p>
            <h2>Counting down to <span>{newYear}</span></h2>
          </div>
        </div>
        <div className="countdown-clock" aria-live="off">
          {[
            ['days', 'days'],
            ['hours', 'hours'],
            ['minutes', 'mins'],
            ['seconds', 'secs'],
          ].map(([unit, label]) => (
            <div className="time-unit" key={unit}>
              <span className="time-number">{String(timeLeft[unit]).padStart(2, '0')}</span>
              <span className="time-label">{label}</span>
            </div>
          ))}
        </div>
        <span className="countdown-footnote">My wish is already right here <span aria-hidden="true">♥</span></span>
      </section>

      <section className="moments-section section-wrap" id="moments">
        <div className="section-heading">
          <div>
            <p className="eyebrow"><span className="eyebrow-line" /> THE BEST BITS OF US</p>
            <h2>Little moments,<br /><span>big feelings.</span></h2>
          </div>
          <p className="section-aside" style={{ fontSize: '2em' }}>
  A few pages from my favorite story.
</p>
        </div>

        <div className="photo-grid">
          {photoSlots.map((photo) => (
            <div className={`memory-card ${photo.shape}`} key={photo.id}>
              <img
  src={`/photos/${photo.number === '01' ? 'ourphoto2' : photo.number === '02' ? 'ourphoto3' : 'ourphoto4'}.jpeg`}
  alt={photo.label}
/>
            </div>
          ))}
        </div>
      </section>

      <section className="love-section" id="letter">
        <div className="love-card">
          <span className="love-card-flower" aria-hidden="true">✿</span>
          <p className="eyebrow">ONE THING I HOPE YOU NEVER FORGET</p>
          <h2>In every version<br />of the future, <span>I choose you.</span></h2>
          <p className="love-subtitle">And I’ll keep choosing you, in all the tiny everyday ways.</p>
          <button className="button button-light" onClick={() => setLetterOpen(true)}>
            There’s a note for you <span aria-hidden="true">♡</span>
          </button>
          <div className="love-doodle doodle-left" aria-hidden="true">♡</div>
          <div className="love-doodle doodle-right" aria-hidden="true">✳</div>
        </div>
      </section>

      <section className="wish-section section-wrap" aria-labelledby="wish-title">
        <div className="wish-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> A LITTLE MIDNIGHT MAGIC</p>
          <h2 id="wish-title">Make a wish,<br /><span>my love.</span></h2>
          <p>Tap the button and send a little love into the new year. I’ll meet you there.</p>
          <button className="button button-primary wish-button" onClick={sendWish}>
            <span aria-hidden="true">♡</span> {wishCount ? 'Send another wish' : 'Send a wish'}
          </button>
          {wishCount > 0 && (
            <p className="wish-confirmation" role="status">
              {wishCount === 1 ? 'One little wish, on its way to you.' : `${wishCount} little wishes, all for you.`} <span aria-hidden="true">♥</span>
            </p>
          )}
        </div>
        <div className="love-meter">
          <div className="meter-topline"><span>HOW MUCH DO I LOVE YOU?</span><span>{loveLevel}%</span></div>
          <div className="meter-heart" aria-hidden="true">♡</div>
          <p>I'd say “to the moon and back,”<br />but even that feels too small.</p>
          <label className="slider-label" htmlFor="love-level">Try to measure it</label>
          <input
            id="love-level"
            className="love-slider"
            type="range"
            min="1"
            max="100"
            value={loveLevel}
            onChange={(event) => setLoveLevel(Number(event.target.value))}
            aria-label="How much I love you"
          />
          <span className="meter-footnote">{loveLevel === 100 ? 'still not enough room on this slider' : 'keep going… there’s no end to it ♡'}</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home"><span className="wordmark-heart">♥</span><span>yours, always</span></a>
        <p>Here’s to all the little things we haven’t done yet.</p>
        <a className="back-to-top" href="#home">back to the top ↑</a>
      </footer>

      {letterOpen && (
        <dialog className="letter-dialog" open aria-labelledby="letter-title">
          <button className="dialog-close" onClick={() => setLetterOpen(false)} aria-label="Close your note">×</button>
          <div className="letter-stamp" aria-hidden="true">♡</div>
          <p className="eyebrow">A NOTE FOR THE NEW YEAR</p>
          <h2 id="letter-title">To my favorite<br />human,</h2>
          <div className="letter-body">
  <p>Happy New Year, my love.</p>

  <p>
    Thank you for making even the simplest days feel special. For every little conversation, silly argument, unexpected laugh, and those quiet moments that mean so much simply because I get to share them with you.
  </p>

  <p>
    I know we won't have perfect days all the time, but I hope we always find our way through them together, with patience, understanding, and a little extra love.
  </p>

  <p>
    I hope this year brings you endless happiness, beautiful memories, and everything your heart has been wishing for. And through it all, I hope you always feel loved, appreciated, and cherished.
  </p>

  <p className="letter-signoff">
    I love you. In this year, the next, and all the ones after that.
    <br />
    <span>Yours, always ♡</span>
  </p>
</div>
          <span className="letter-decoration" aria-hidden="true">✳</span>
        </dialog>
      )}
    </main>
  );
}

export default App;
