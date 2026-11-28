export default function AboutSection({ copy }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-ledger">
          <div className="about-ledger-left">
            <h2 className="section-title">{copy.title}</h2>
            <p className="about-bio-text">{copy.bio}</p>
          </div>

          <div className="about-ledger-right">
            {copy.rows.map((row) => (
              <div className="about-ledger-row" key={row.num}>
                <span className="mono-label about-row-num">{row.num}</span>
                <div className="about-row-content">
                  <h3 className="about-row-label">{row.label}</h3>
                  <p className="about-row-value">{row.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
