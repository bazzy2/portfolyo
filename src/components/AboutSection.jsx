export default function AboutSection({ copy }) {
  return (
    <section id="about" className="about-section">
      <div className="container">
        <div className="about-editorial-head">
          <div className="about-portrait-frame">
            <img
              src="/images/hakkimda.png"
              alt={copy.portraitAlt}
              className="about-portrait-img"
            />
          </div>

          <div className="about-intro-col">
            <h2 className="section-title" style={{ marginTop: 0 }}>
              {copy.title}
            </h2>
            <p className="about-bio-text">{copy.bio}</p>
          </div>
        </div>

        <div className="about-grid">
          {copy.blocks.map((block) => (
            <div className="about-col" key={block.label}>
              <h3 className="about-col-label">{block.label}</h3>
              <ul className="about-col-list">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
