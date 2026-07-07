import { useSeo } from '../hooks/useSeo';
import { petStats } from '../data/statistics';

export default function Statistics() {
  useSeo({
    title: 'UK Pet Ownership Statistics 2026',
    description:
      'Explore UK pet ownership statistics for 2026, including how many households own dogs, cats, fish, and other pets across the United Kingdom.',
  });

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="page-icon">📊</span>
          <h1>UK Pet Ownership Statistics</h1>
          <p>{petStats.intro}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid grid-4 stats-grid">
            {petStats.headline.map((stat) => (
              <div key={stat.label} className="stat-card">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container prose-narrow">
          <h2 className="section-title">Most Popular Pets in the UK</h2>
          <div className="bar-chart">
            {petStats.popularity.map((row) => (
              <div key={row.pet} className="bar-row">
                <span className="bar-label">{row.pet}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${row.percent * 2.5}%` }}>
                    {row.percent}%
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="tool-note">{petStats.note}</p>
        </div>
      </section>

      <section className="section">
        <div className="container prose-narrow">
          <h2 className="section-title">Key Facts</h2>
          <ul className="fact-list">
            {petStats.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
