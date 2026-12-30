const papers = [
  [
    'IEEE ICCCNT 2024',
    'Published. Co-author.',
    'Enhancing Efficiency of Wind Farm Energy using Digital Twin Technology',
    'https://doi.org/10.1109/ICCCNT61001.2024.10724122',
    'Read paper',
  ],
  [
    'MARC 2027',
    'Accepted. Registration paid. Presentation pending. First and corresponding author.',
    'The Mild-Grade Challenge: Resolution and Fusion in Cross-Dataset Diabetic Retinopathy Grading',
    'https://doi.org/10.57967/hf/11665',
    'Model weights',
  ],
  [
    'HCSET 2026',
    'Accepted and presented. First author. Proceedings pending.',
    'HybridDR-Net: Bidirectional Cross-Attention Fusion of DINOv2 and ConvNeXt for Multi-Stage Diabetic Retinopathy Grading',
    'https://github.com/kulharshit21/Research-Project-HybridDR-Net-',
    'Research code',
  ],
  [
    'MAMAGuard-Net',
    'Manuscript in preparation. First and corresponding author.',
    'Smooth Shared Affine Intensity Augmentation for Multisource Breast Tumor Segmentation in Dynamic Contrast-Enhanced MRI: A Controlled Internal Evaluation',
    'https://doi.org/10.57967/hf/11666',
    'Open research release',
  ],
];
export default function Publications() {
  return (
    <section id="publications" className="split">
      <div>
        <h2>Publications &amp; research</h2>
        <p>One published paper and two accepted conference papers.</p>
        <a href="https://scholar.google.com/citations?user=vNAKXr8AAAAJ&hl=en">
          Google Scholar
        </a>{' '}
        /{' '}
        <a href="https://www.researchgate.net/profile/Harshit-Kulkarni-4">
          ResearchGate
        </a>
      </div>
      <div>
        {papers.map(([venue, status, title, url, label]) => (
          <article key={venue}>
            <div className="domain">{venue}</div>
            <h3>{title}</h3>
            <p>{status}</p>
            <a href={url}>{label}</a>
          </article>
        ))}
      </div>
    </section>
  );
}
