import Signal from './Signal';
import photo from '../harshit.webp';
import { Github, Linkedin, MapPin, GraduationCap, Mail } from 'lucide-react';
export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="wrap intro">
        <h1>
          Harshit <br />
          Kulkarni
        </h1>
        <div className="portrait">
          <Signal />
          <img
            src={photo}
            width="800"
            height="859"
            fetchPriority="high"
            alt="Harshit Kulkarni"
          />
        </div>
        <div className="bio">
          <p className="role">
            AI systems engineer &amp; medical AI researcher
          </p>
          <p>
            I’m a final-year computer science student at SRMIST. I build memory
            tools for coding agents, detect fraud in transaction streams, and
            study how AI grades retinal images.
          </p>
          <div className="location">
            <MapPin size={17} aria-hidden />
            Chennai, India <span /> Open to 2027 roles
          </div>
          <div className="actions">
            <a className="primary" href="#projects">
              View projects
            </a>
            <a href="#publications">Publications</a>
          </div>
          <div className="social">
            <a href="https://github.com/kulharshit21">
              <Github size={18} aria-hidden />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/harshit-ravindra-kulkarni-4a6554276">
              <Linkedin size={18} aria-hidden />
              LinkedIn
            </a>
            <a href="https://scholar.google.com/citations?user=vNAKXr8AAAAJ&hl=en">
              <GraduationCap size={19} aria-hidden />
              Google Scholar
            </a>
            <a href="mailto:kulharshit21@gmail.com">
              <Mail size={17} aria-hidden />
              Email me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
