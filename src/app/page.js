export default function Home() {
  return (
    <main className="landing">
      <nav className="nav">
        <a className="brand" href="./" aria-label="TIME DEBT home">
          <span className="brandMark">↗</span>
          <span>TIME DEBT</span>
          <span className="brandSlash">/ STUDY PROTOCOL</span>
        </a>
        <span className="navNote">YOUR FOCUS ACCOUNT</span>
      </nav>

      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow"><span className="liveDot" /> A SMALL SYSTEM FOR SHOWING UP</p>
          <h1>Make time.<br /><span>Pay it back.</span></h1>
          <p className="intro">
            Turn focused study sessions into progress you can see.
            Keep your balance moving, one minute at a time.
          </p>
          <a className="cta" href="app/">
            Let&apos;s get started <span aria-hidden="true">↗</span>
          </a>
          <p className="microcopy">NO ACCOUNT NEEDED · YOUR DATA STAYS IN THIS BROWSER</p>
        </div>

        <aside className="preview" aria-label="Illustrative app preview">
          <div className="previewTop">
            <span className="eyebrow">OUTSTANDING TIME DEBT</span>
            <span className="status"><i /> LIVE BALANCE</span>
          </div>
          <div className="balance">06:00 <small>HRS : MIN</small></div>
          <p className="muted">Your next 6 hours are on the clock.</p>
          <div className="progressHead"><span>DAILY PAYMENT PROGRESS</span><span>0%</span></div>
          <div className="progress"><i /></div>
          <div className="previewBottom">
            <div><span className="eyebrow">DAILY ALLOCATION</span><strong>+06h 00m</strong></div>
            <div className="sun">☀</div>
          </div>
          <div className="previewFoot"><span>TIME DEBT / 001</span><span>STUDY PROTOCOL</span></div>
        </aside>
        <div className="orbit orbitOne" />
        <div className="orbit orbitTwo" />
      </section>

      <footer className="footer">
        <span>BUILD CONSISTENCY, NOT PRESSURE.</span>
        <span>TIME DEBT <b>©</b> STUDY PROTOCOL</span>
      </footer>
    </main>
  );
}
