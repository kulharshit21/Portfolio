import Projects from './Projects';
import Publications from './Publications';
import Experience from './Experience';
import Certifications from './Certifications';
import Contact from './Contact';
export default function BelowFold() {
  return (
    <>
      <Projects />
      <Publications />
      <Experience />
      <section id="skills" className="split">
        <h2>Skills</h2>
        <dl>
          <dt>Machine learning</dt>
          <dd>
            Python, PyTorch, scikit-learn, XGBoost, Transformers, LoRA,
            retrieval-augmented generation
          </dd>
          <dt>Medical imaging and evaluation</dt>
          <dd>
            Retinal image grading, 3D MRI segmentation, cross-dataset
            validation, calibration, DINOv2, ConvNeXt, nnU-Net
          </dd>
          <dt>Data platforms</dt>
          <dd>SQL, PostgreSQL, PySpark, Redis, Kafka, Bytewax, MLflow</dd>
          <dt>Applications and infrastructure</dt>
          <dd>
            TypeScript, React, Next.js, FastAPI, C++, Qt, AWS, Docker,
            Kubernetes, GitHub Actions
          </dd>
        </dl>
      </section>
      <section id="education" className="split">
        <h2>Education</h2>
        <div>
          <h3>B.Tech in Computer Science and Engineering</h3>
          <p>SRM Institute of Science and Technology, Kattankulathur</p>
          <p>
            July 2023 – June 2027
            <br />
            CGPA 8.63/10
          </p>
        </div>
      </section>
      <Certifications />
      <section id="competitions" className="split">
        <h2>Competitions</h2>
        <div>
          <h3>Solar Filament Panoptic Segmentation</h3>
          <p>77th on the final Kaggle leaderboard in 2026.</p>
          <h3>Novartis Breast Cancer Progression Prediction</h3>
          <p>
            348th of 4,934 teams on the live leaderboard as of December 30,
            2026.
          </p>
          <a href="https://www.kaggle.com/harshitkulkarni07">Kaggle profile</a>
        </div>
      </section>
      <Contact />
      <footer>
        © {new Date().getFullYear()} Harshit Ravindra Kulkarni{' '}
        <a href="#home">Back to top</a>
      </footer>
    </>
  );
}
