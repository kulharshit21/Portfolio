const jobs = [
  [
    'Lights Innovation Lab',
    'Research intern',
    'Jan – Jul 2026',
    'I co-developed RiGE with a six-person research team. We classified sleep disorders using 43 physiological features and kept each participant’s data in a single fold during cross-validation.',
  ],
  [
    'RTips Technology',
    'Software engineering intern',
    'Jun – Jul 2025',
    'I profiled and debugged C/C++ graphics workloads, then refactored them for consistent output under performance testing.',
  ],
  [
    'RhynoEV',
    'Web development intern',
    'Jun – Aug 2024',
    'I built responsive React interfaces and connected them to REST APIs for an electric mobility website.',
  ],
];
export default function Experience() {
  return (
    <section id="experience" className="split">
      <h2>Experience</h2>
      <div>
        {jobs.map(([company, role, date, text]) => (
          <article key={company}>
            <div className="domain">{date}</div>
            <h3>
              {role} at {company}
            </h3>
            <p>{text}</p>
          </article>
        ))}
        <article>
          <div className="domain">Open source</div>
          <h3>Instructor</h3>
          <p>
            I contributed a fix that preserves valid control characters in
            streamed JSON strings. The maintainer incorporated{' '}
            <a href="https://github.com/567-labs/instructor/pull/2893">
              my patch
            </a>{' '}
            into{' '}
            <a href="https://github.com/567-labs/instructor/pull/2899">
              merged pull request #2899
            </a>
            .
          </p>
        </article>
      </div>
    </section>
  );
}
