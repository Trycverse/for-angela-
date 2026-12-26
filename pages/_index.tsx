import React, { useEffect, useState } from "react";
import { Button } from "../components/Button";
import styles from "./_index.module.css";

const birthday = new Date("2027-01-27T00:00:00").getTime();

const petals = Array.from({ length: 22 }, (_, i) => ({
  left: `${(i * 37 + 8) % 100}%`,
  delay: `${(i % 8) * -1.7}s`,
  duration: `${12 + (i % 7) * 2}s`,
  size: `${8 + (i % 5) * 3}px`,
}));

const confettiPieces = Array.from({ length: 42 }, (_, i) => ({
  left: `${(i * 53 + 7) % 100}%`,
  delay: `${(i % 9) * 0.025}s`,
  color: ["#b85f78", "#e5b96f", "#e7a9a8", "#a7b69a", "#d9a9c1"][i % 5],
  rotate: `${(i * 47) % 360}deg`,
  drift: `${((i * 17) % 160) - 80}px`,
}));

export default function HomePage() {
  const [step, setStep] = useState(0);
  const [giftOpened, setGiftOpened] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [celebrating, setCelebrating] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const remaining = Math.max(0, birthday - now);
  const days = Math.floor(remaining / 86400000);
  const hours = Math.floor((remaining % 86400000) / 3600000);
  const minutes = Math.floor((remaining % 3600000) / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  const birthdayArrived = remaining === 0;

  const next = () => {
    setCelebrating(true);
    window.setTimeout(() => setCelebrating(false), 1450);
    setStep((current) => Math.min(current + 1, 5));
    setGiftOpened(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const back = () => {
    setStep((current) => Math.max(current - 1, 0));
    setGiftOpened(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className={styles.page}>
      <div className={styles.grain} aria-hidden="true" />
      <div className={styles.ambient} aria-hidden="true"><i /><i /><i /><i /></div>
      {celebrating && <div className={styles.confetti} aria-hidden="true">{confettiPieces.map((piece, i) => <span key={i} style={{ left: piece.left, animationDelay: piece.delay, background: piece.color, "--drift": piece.drift, "--turn": piece.rotate } as React.CSSProperties} />)}</div>}
      <div className={styles.petals} aria-hidden="true">
        {petals.map((p, i) => <span key={i} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration, width: p.size, height: `calc(${p.size} * 1.45)` }} />)}
      </div>
      <nav className={styles.nav}>
        <span className={styles.brand}>a little letter <i>✳</i></span>
        <span className={styles.navDate}>A LITTLE SURPRISE FOR ANGEL</span>
      </nav>

      <div className={styles.progress} aria-label={`Surprise ${step + 1} of 6`}>
        {Array.from({ length: 6 }, (_, i) => <span key={i} className={i <= step ? styles.progressActive : ""} />)}
      </div>

      <div className={styles.stage} key={step}>
        {step === 0 && <section className={`${styles.panel} ${styles.hero}`}>
          <div className={styles.heroGlow} />
          <p className={styles.eyebrow}>A NOTE FROM THE HEART</p>
          <h1>Hey, <em>Angel.</em><span className={styles.heart}>♡</span></h1>
          <p className={styles.heroText}>I have a little something for you.<br />Take your time opening each part...</p>
          <button className={styles.envelope} onClick={next} aria-label="Open Angel's letter">
            <div className={styles.envelopeBack} />
            <div className={styles.letterPeek}><span>For Angel</span><i>with sincerity</i></div>
            <div className={styles.envelopeFlap} />
            <div className={styles.envelopeFront} />
            <div className={styles.seal}>♡</div>
          </button>
          <Button onClick={next} className={styles.actionButton} size="lg" shape="pill">Break the seal & open  ♡</Button>
          <span className={styles.helper}>SURPRISE 01 · THE LETTER</span>
        </section>}

        {step === 1 && <section className={`${styles.panel} ${styles.letterPanel}`}>
          <div className={styles.sectionKicker}>01 — SOMETHING I NEED TO SAY</div>
          <article className={styles.paper}>
            <div className={styles.paperTop}><span>✳</span><span>A LETTER FOR ANGEL</span><span>✳</span></div>
            <p className={styles.salutation}>Dear Angel,</p>
            <p>Before this year comes to an end, I want to take a moment to say something that I probably should have said properly a long time ago.</p>
            <p>I'm sorry for the times I hurt you this year. I'm sorry for the moments I made you feel bad, for the things I said or did that might have left you disappointed, and for the times I could have handled things better.</p>
            <p>I know that words cannot undo everything, and I don't expect a simple apology to erase how you felt. But I genuinely want you to know that I'm sorry.</p>
            <p>You deserved more understanding, more kindness, and better moments than some of the ones this year brought.</p>
            <p>I hope you don't carry the weight of those unpleasant moments into the new year.</p>
            <p>As we look forward, I sincerely hope the coming year brings you peace, happiness, growth, answered prayers, beautiful opportunities, and everything your heart has been quietly wishing for.</p>
            <p>And hopefully, it becomes the beginning of something beautiful for you.</p>
            <p className={styles.lastLine}>You deserve beautiful things, Angel. <span>♡</span></p>
            <div className={styles.signature}>With sincerity<span>always</span></div>
            <div className={styles.paperBottom}>✧ &nbsp; TAKE GOOD CARE OF YOUR HEART &nbsp; ✧</div>
          </article>
          <Button onClick={next} className={styles.actionButton} size="lg" shape="pill">There's more for you  →</Button>
        </section>}

        {step === 2 && <section className={`${styles.panel} ${styles.chapterPanel}`}>
          <div className={styles.sun} /><div className={styles.skyDoodles} aria-hidden="true"><span>✦</span><span>✧</span><span>♡</span><span>✿</span></div>
          <div className={styles.chapterContent}>
            <div className={styles.sectionKicker}>02 — A FRESH START</div>
            <span className={styles.tinyFlower}>✿</span>
            <h2>A new chapter<br /><em>awaits...</em></h2>
            <p>May the coming year be kinder to you. May you find reasons to smile more, opportunities to grow, people who genuinely value you, and moments that remind you how special life can be.</p>
            <p>Whatever the previous year held, I hope the next chapter gives you plenty of reasons to look forward to tomorrow.</p>
            <div className={styles.flowerLine}>✿ &nbsp; ✾ &nbsp; ✿</div>
          </div>
          <Button onClick={next} className={styles.actionButton} size="lg" shape="pill">Show me what's next  →</Button>
        </section>}

        {step === 3 && <section className={`${styles.panel} ${styles.countdownSection}`}>
          <div className={styles.sectionKicker}>03 — A DATE WORTH CELEBRATING</div>
          <div className={styles.countdownOrnament}>✧</div><div className={styles.countdownRings} aria-hidden="true"><i /><i /><i /></div>
          <h2>{birthdayArrived ? "Today is your day, Angel!" : "Someone special is getting closer to her day"}<span>♡</span></h2>
          <p className={styles.dateLine}>JANUARY 27, 2027 <span>·</span> A beautiful day for a beautiful soul.</p>
          {birthdayArrived ? <div className={styles.birthdayNow}>Happy Birthday, Angel! 🎂</div> : <div className={styles.timer}>
            {[[days, "DAYS"], [hours, "HOURS"], [minutes, "MINUTES"], [seconds, "SECONDS"]].map(([value, label]) => <div className={styles.timeUnit} key={label}><strong>{String(value).padStart(2, "0")}</strong><span>{label}</span></div>)}
          </div>}
          <div className={styles.countdownNote}>A new age. New memories. More reasons to smile.</div>
          <Button onClick={next} className={styles.actionButton} size="lg" shape="pill">There's a birthday wish waiting  →</Button>
        </section>}

        {step === 4 && <section className={`${styles.panel} ${styles.wishes}`}>
          <div className={styles.wishesInner}>
            <div className={styles.sectionKicker}>04 — A BLESSING FOR YOUR NEW AGE</div>
            <div className={styles.cake}>✧<span>♡</span>✧</div>
            <div className={styles.birthdayConfetti} aria-hidden="true">🎉　✨　🎈　✨　🎉</div>
            <h2>Dear <em>Angel,</em></h2>
            <p>When your birthday arrives, I hope you feel celebrated, appreciated, loved, and genuinely happy.</p>
            <p>May this new age bring you closer to your dreams. May God bless the things you work towards, protect your peace, and surprise you with blessings you never saw coming.</p>
            <p className={styles.wishLast}>You deserve a beautiful year ahead.</p>
            <div className={styles.wishSignature}>With love &nbsp;♡</div>
          </div>
          <Button onClick={next} className={styles.actionButton} size="lg" shape="pill">One final surprise  →</Button>
        </section>}

        {step === 5 && <section className={`${styles.panel} ${styles.finalSection}`}>
          <div className={styles.sectionKicker}>05 — ONE LAST THING</div>
          <h2>One last thing<br /><em>before you go...</em></h2>
          <p>A little something, just for you.</p>
          <button className={`${styles.gift} ${giftOpened ? styles.giftOpen : ""}`} onClick={() => setGiftOpened((v) => !v)} aria-label="Open the gift">
            <span className={styles.giftLid} /><span className={styles.giftBox}><i /></span><span className={styles.giftBow}>♡</span><span className={styles.giftSpark}>✧</span>
          </button>
          <Button onClick={() => setGiftOpened((v) => !v)} size="lg" shape="pill" className={styles.actionButton}>{giftOpened ? "Close your surprise ↑" : "Unwrap your surprise  ♡"}</Button>
          {giftOpened && <div className={styles.surprise}>
            <span className={styles.surpriseStar}>✧</span>
            <h3>Thank you for being part of my year, Angel.</h3>
            <p>I'm sorry for the hurt, and I genuinely wish you nothing but beautiful things ahead.</p>
            <p>Here's to healing, growth, happiness, and hopefully a much more beautiful chapter.</p>
            <div>With love <span>♡</span></div>
          </div>}
          {giftOpened && <button className={styles.restart} onClick={() => { setStep(0); setGiftOpened(false); }}>Experience it again ↺</button>}
        </section>}
      </div>

      {step > 0 && step < 5 && <button className={styles.backButton} onClick={back}>← Go back</button>}
      <footer className={styles.footer}><span>MADE WITH A SINCERE HEART</span><span>♡</span><span>FOR ANGEL CHIBUEZE CHIWENDU</span></footer>
    </main>
  );
}
  169