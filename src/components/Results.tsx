const benchmarks: Record<
  string,
  { title: string; rows: [string, number][]; max: number; suffix: string }
> = {
  'contextforge-ai': {
    title: 'Critical facts recalled in 30 scenarios',
    rows: [
      ['Most recent notes', 44],
      ['ContextForge', 83.3],
    ],
    max: 100,
    suffix: '%',
  },
  'hybriddr-resolution-benchmark': {
    title: 'F1 score for mild retinopathy',
    rows: [
      ['Fusion at 224 px', 0.0829],
      ['Fusion at 448 px', 0.2303],
      ['CNN at 448 px', 0.3437],
    ],
    max: 1,
    suffix: '',
  },
  'bytewatch-fraud-platform': {
    title: '36 automated tests by language',
    rows: [
      ['Python', 28],
      ['TypeScript', 8],
    ],
    max: 36,
    suffix: '',
  },
};
export default function Results({ repo }: { repo: string }) {
  const data = benchmarks[repo];
  if (!data) return null;
  return (
    <figure className="results">
      <figcaption>{data.title}</figcaption>
      {data.rows.map(([label, value]) => (
        <div key={label}>
          {label}
          <b>
            {value}
            {data.suffix}
          </b>
          <div className="track">
            <span style={{ width: (100 * value) / data.max + '%' }} />
          </div>
        </div>
      ))}
    </figure>
  );
}
