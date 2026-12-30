interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  badgeUrl?: string;
  validation?: string;
}

const certifications: Certification[] = [
  {
    id: 5,
    title: 'Claude 101 (course badge)',
    issuer: 'Claude Academy',
    date: 'Dec 2026',
    badgeUrl:
      'https://academy.claude.com/verify/eaffa97256ab29e932fd4b61dec37ba8',
  },
  {
    id: 6,
    title: 'Introduction to Claude Cowork (course badge)',
    issuer: 'Claude Academy',
    date: 'Dec 2026',
    badgeUrl:
      'https://academy.claude.com/verify/a265a4755ebfa271fe86d5be8c50fc1a',
  },
  {
    id: 0,
    title: 'AWS Certified Machine Learning Engineer – Associate',
    issuer: 'Amazon Web Services',
    date: 'May 10, 2026 – May 10, 2029',
    validation: '257d7e321dff4e79844bfc51ceb74b61',
  },
  {
    id: 1,
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    date: 'May 2026',
    badgeUrl:
      'https://www.credly.com/badges/82e100c6-7e1c-4989-895b-3a6cc60d2acb/public_url',
  },
  {
    id: 2,
    title: 'MongoDB Associate Developer – Python',
    issuer: 'MongoDB',
    date: 'May 2026',
    badgeUrl:
      'https://www.credly.com/badges/98dd8b6e-9d5a-41eb-8f20-adfdbdef1522/public_url',
  },
  {
    id: 3,
    title: 'SAP Certified – SAP Generative AI Developer',
    issuer: 'SAP',
    date: 'Mar 2026',
    badgeUrl:
      'https://www.credly.com/badges/7d4e1808-ca11-4c19-9a4a-e7a9644aed8e/public_url',
  },
  {
    id: 4,
    title: 'AWS Academy Graduate – Cloud Architecting',
    issuer: 'Amazon Web Services',
    date: 'Apr 2026',
    badgeUrl:
      'https://www.credly.com/badges/edf91b6d-525e-495b-a6ce-e37cde72b8bf/public_url',
  },
];
export default function Certifications() {
  return (
    <section id="certifications" className="split">
      <h2>Certifications</h2>
      <ul>
        {certifications.map((c) => (
          <li key={c.id}>
            {c.badgeUrl ? <a href={c.badgeUrl}>{c.title}</a> : c.title} (
            {c.date})
            {c.validation && (
              <details className="certificate">
                <summary>Verify AWS certification</summary>
                <p>
                  Enter this validation number on the{' '}
                  <a href="https://aws.amazon.com/verification">
                    AWS verification page
                  </a>
                  .
                </p>
                <code>{c.validation}</code>
              </details>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
