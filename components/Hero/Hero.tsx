import Image from "next/image";
import "./hero.css";

export default function Hero() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
  
  return (
    <section className="hero">
      <Image
        src="/hero/herobackground.jpg"
        alt="Event Background"
        fill
        priority
        className="hero-bg"
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <div className="hero-logo">
          <Image
            src="/hero/logo.png"
            alt="Simplilearn"
            width={280}
            height={86}
            priority
          />
        </div>
        <div className="hero-badge-row">
          <span className="hero-badge">Invite-Only</span>
          <span className="hero-subtitle">
            An Executive Roundtable · Launch
          </span>
        </div>
        <h1 className="hero-title">
          {typeof window !== 'undefined' && window.innerWidth <= 768 ? (
            <>
              <span className="first-line" style={{fontWeight: 700}}>The Skills That Matter Next:</span>
              <br />
              <span className="second-line">Preparing Your Workforce</span>
              <br />
              <span className="third-line">& Leaders for the AI Era</span>
            </>
          ) : (
            <span className="typing-container">
              <span className="typing-line first-line">The Skills That Matter Next:</span>
              <span className="typing-line second-line">Preparing Your Workforce</span>
              <span className="typing-line third-line">& Leaders for the AI Era</span>
            </span>
          )}
        </h1>
        <div className="hero-info">
          <p>
            <Image src="/hero/calender-icon.svg" alt="" width={18} height={18} />
            February 20, 2026
          </p>
          <p>
            <Image src="/hero/location-icon.svg" alt="" width={18} height={18} />
            Chamberlain's Steak & Fish House, Dallas
          </p>
        </div>
      </div>
    </section>
  );
}