export default function Hero({ copy }) {
  return (
    <section id="hero" className="hero-section">
      <div
        className="container"
        style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}
      >
        <div className="hero-headline-wrap">
          <h1 className="hero-line-1">{copy.line1}</h1>
          <p className="hero-line-2">{copy.line2}</p>
          <p className="hero-subtitle">{copy.subtitle}</p>
        </div>

        <div className="hero-footer-strip">
          {copy.meta.map((item) => (
            <div className="meta-cell" key={item.label}>
              <span className="meta-label">{item.label}</span>
              <span className="meta-value">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
