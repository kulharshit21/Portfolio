import CopyButton from './CopyButton';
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
    'Across 33,213 screened retinal images, a 448-pixel CNN achieved a mild-grade F1 score of 0.344 versus 0.230 for the fusion model at the same resolution.',
  ],
  [
    'HCSET 2026',
    'Accepted and presented. First author. Proceedings pending.',
    'HybridDR-Net: Bidirectional Cross-Attention Fusion of DINOv2 and ConvNeXt for Multi-Stage Diabetic Retinopathy Grading',
    'https://github.com/kulharshit21/Research-Project-HybridDR-Net-',
    'Research code',
    'HybridDR-Net combined two image encoders. Quadratic weighted kappa reached 0.9475 on the source test set and 0.8173 on IDRiD after adaptation without target labels.',
  ],
  [
    'MAMAGuard-Net',
    'Manuscript in preparation. First and corresponding author.',
    'Smooth Shared Affine Intensity Augmentation for Multisource Breast Tumor Segmentation in Dynamic Contrast-Enhanced MRI: A Controlled Internal Evaluation',
    'https://doi.org/10.57967/hf/11666',
    'Open research release',
    'Five augmentation protocols were tested on 1,506 breast MRI cases. The highest observed out-of-fold Dice score was 0.7974 in this internal evaluation.',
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
        {papers.map(([venue, status, title, url, label, result]) => (
          <article key={venue}>
            <div className="domain">{venue}</div>
            <h3>{title}</h3>
            <p>{status}</p>
            {result && (
              <details className="study">
                <summary>
                  Study results<span className="sr-only"> for {venue}</span>
                </summary>
                <p>{result}</p>
              </details>
            )}
            <div className="copy-line">
              <a href={url}>{label}</a>
              {url.startsWith('https://doi.org/') && (
                <CopyButton
                  label={label === 'Read paper' ? 'paper DOI' : 'model DOI'}
                  value={url.slice('https://doi.org/'.length)}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
