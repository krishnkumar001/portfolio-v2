import { CheckCircle2, Download, Eye, Mail, Phone } from 'lucide-react';
import { COVER_LETTER, PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionAnim } from './SectionAnim';

export function CoverLetter() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="cover-letter" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-eyebrow">
              <SectionAnim kind="cover-letter" />
              Cover Letter
            </span>
            <h2 className="section-title">Application &amp; Key Highlights</h2>
            <p className="section-subtitle">
              Read my cover letter directly below or download the PDF copy alongside my resume.
            </p>
          </div>

          <div className="cover-letter-actions">
            <a
              href={PROFILE.coverLetterUrl}
              download={PROFILE.coverLetterFileName}
              className="btn btn-primary"
            >
              <Download size={16} />
              <span>Download Cover Letter</span>
            </a>
            <a
              href={PROFILE.coverLetterUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              <Eye size={16} />
              <span>Preview PDF</span>
            </a>
          </div>
        </div>

        <article className="cover-letter-card">
          <div className="cover-letter-topbar">
            <div>
              <h3 className="cover-letter-heading">Cover Letter</h3>
              <p className="cover-letter-badge">{COVER_LETTER.badge}</p>
            </div>
            <span className="cover-letter-file-chip">{PROFILE.coverLetterFileName}</span>
          </div>

          <div className="cover-letter-body">
            <p className="cover-letter-greeting">{COVER_LETTER.greeting}</p>

            {COVER_LETTER.introParagraphs.map((paragraph) => (
              <p key={paragraph} className="cover-letter-para">
                {paragraph}
              </p>
            ))}

            <div className="cover-letter-highlights-box">
              <h4>Key Highlights</h4>
              <ul className="cover-letter-highlights">
                {COVER_LETTER.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {COVER_LETTER.closingParagraphs.map((paragraph) => (
              <p key={paragraph} className="cover-letter-para">
                {paragraph}
              </p>
            ))}

            <div className="cover-letter-signature">
              <p className="cover-letter-signoff">{COVER_LETTER.signOff}</p>
              <p className="cover-letter-name">{COVER_LETTER.signatureName}</p>
              <p className="cover-letter-role">{COVER_LETTER.signatureRole}</p>
              <div className="cover-letter-contact-strip">
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}>
                  <Phone size={13} />
                  <span>{PROFILE.phone}</span>
                </a>
                <a href={`mailto:${PROFILE.email}`}>
                  <Mail size={13} />
                  <span>{PROFILE.email}</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/krishnakumar4959"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>linkedin.com/in/krishnakumar4959</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
