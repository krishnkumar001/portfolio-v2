import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { CuteRobo } from './CuteRobo';
import { SectionAnim } from './SectionAnim';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

export function Contact() {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'info' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked.
    }
  };

  const buildMailtoHref = () => {
    const subj = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    return `mailto:${PROFILE.email}?subject=${subj}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus('sending');
    setFeedback('');

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim() || 'New Portfolio Message',
          message: form.message.trim(),
          _subject: `Portfolio Contact: ${form.subject.trim() || form.name.trim()}`,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;

      if (!response.ok || data?.success === 'false' || data?.success === false) {
        const msg = data?.message || 'Unable to send automatically right now.';
        if (msg.toLowerCase().includes('activation')) {
          setStatus('info');
          setFeedback(
            `One-time form activation email was sent to ${PROFILE.email}. Click "Activate Form" in your Gmail once (for this site URL), or click "Open Email App" to send immediately.`
          );
          return;
        }
        throw new Error(msg);
      }

      setStatus('sent');
      setFeedback(
        `Sent to ${PROFILE.email}! (If this is your very first test, check Gmail Inbox/Spam once to confirm FormSubmit activation.)`
      );
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus('error');
      const reason = err instanceof Error ? err.message : 'Network error';
      setFeedback(`${reason} You can also click "Open Email App" to send directly.`);
    }
  };

  return (
    <section id="contact" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <SectionAnim kind="contact" />
            Get In Touch
          </span>
          <h2 className="section-title">Let&apos;s build your next mobile or web product.</h2>
          <p className="section-subtitle">
            Looking for a React Native Developer with iOS, Android, and backend integration
            experience? Send a message straight to my email or download my resume below.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h3>Direct Channels &amp; Resume</h3>
            <p className="contact-note">
              Available for React Native &amp; Full-Stack Mobile engineering opportunities. Feel free
              to call, email, or grab a PDF copy of my resume.
            </p>

            <div className="contact-detail-list">
              <div className="contact-detail">
                <Mail size={17} />
                <div>
                  <span className="contact-detail-label">Email</span>
                  <a href={`mailto:${PROFILE.email}`} className="contact-detail-value">
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  className="icon-copy-btn"
                  onClick={handleCopy}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                </button>
              </div>

              <div className="contact-detail">
                <Phone size={17} />
                <div>
                  <span className="contact-detail-label">Phone</span>
                  <a
                    href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                    className="contact-detail-value"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <MapPin size={17} />
                <div>
                  <span className="contact-detail-label">Location</span>
                  <span className="contact-detail-value">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            <div className="resume-download-box">
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="btn btn-primary btn-resume-robo"
                style={{ flex: 1 }}
              >
                <CuteRobo size={20} />
                <span>Download Resume (PDF)</span>
                <Download size={15} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                title="View Resume in new tab"
              >
                <Eye size={16} />
                <span>Preview</span>
              </a>
            </div>

            <div className="resume-download-box">
              <a
                href={PROFILE.coverLetterUrl}
                download={PROFILE.coverLetterFileName}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                <Download size={16} />
                <span>Download Cover Letter (PDF)</span>
              </a>
              <a
                href={PROFILE.coverLetterUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
                title="View Cover Letter in new tab"
              >
                <Eye size={16} />
                <span>Preview</span>
              </a>
            </div>

            <div className="contact-socials">
              {PROFILE.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel={s.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="contact-social-card"
                >
                  <span className="contact-social-label">{s.label}</span>
                  <span className="contact-social-handle">{s.handle}</span>
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label className="form-field">
                <span>Your Name</span>
                <input
                  type="text"
                  required
                  placeholder="Recruiter / Hiring Manager"
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                />
              </label>

              <label className="form-field">
                <span>Email Address</span>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                />
              </label>
            </div>

            <label className="form-field">
              <span>Subject</span>
              <input
                type="text"
                placeholder="React Native Developer Role / Project Inquiry"
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
              />
            </label>

            <label className="form-field">
              <span>Message</span>
              <textarea
                rows={5}
                required
                placeholder="Tell me about the role, app idea, or timeline..."
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              />
            </label>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
                {status === 'sent' ? (
                  <>
                    <Check size={16} />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                  </>
                )}
              </button>

              <a href={buildMailtoHref()} className="btn btn-secondary">
                <ExternalLink size={15} />
                <span>Open Email App</span>
              </a>
            </div>

            {status === 'sent' && <p className="form-success-note">{feedback}</p>}
            {status === 'info' && (
              <p className="form-info-note">
                <AlertCircle size={15} />
                <span>{feedback}</span>
              </p>
            )}
            {status === 'error' && (
              <p className="form-error-note">
                <AlertCircle size={15} />
                <span>{feedback}</span>
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
