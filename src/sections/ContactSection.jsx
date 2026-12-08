import { useState } from 'react';
import { Check, Copy, ExternalLink, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeader } from '../components/SectionHeader';
import { personalInfo } from '../data/portfolioData';
import './ContactSection.css';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';

export function ContactSection() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', message: '', mailtoHref: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personalInfo.email}`;
    }
  };

  const buildMailtoHref = ({ name, email, message }) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
    );
    return `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus({
        type: 'error',
        message: 'Please fill in your name, email address, and message before submitting.',
        mailtoHref: '',
      });
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setStatus({
        type: 'error',
        message: 'Please enter a valid email address.',
        mailtoHref: '',
      });
      return;
    }

    const mailtoHref = buildMailtoHref({
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    if (FORMSPREE_ENDPOINT) {
      setIsSubmitting(true);
      setStatus({ type: 'idle', message: '', mailtoHref: '' });
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
          }),
        });

        if (!response.ok) {
          throw new Error('Form endpoint returned a non-OK response.');
        }

        setFormState({ name: '', email: '', message: '' });
        setStatus({
          type: 'success',
          message: 'Your message has been delivered successfully. Thank you for reaching out!',
          mailtoHref: '',
        });
      } catch {
        setStatus({
          type: 'error',
          message:
            'The configured form service could not process the request right now. You can send your message directly via your email client below.',
          mailtoHref,
        });
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Honest email-client fallback when no backend/Formspree endpoint is configured
    window.location.href = mailtoHref;
    setStatus({
      type: 'info',
      message: `No web form backend is configured yet, so your default email client is opening with a pre-filled draft to ${personalInfo.email}.`,
      mailtoHref,
    });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal>
          <SectionHeader
            eyebrow="Get in Touch"
            title="Let's Connect"
            subtitle="I'm always interested in learning, collaborating and exploring opportunities in software development and AI/ML."
          />
        </Reveal>

        <div className="contact__grid">
          <Reveal>
            <div className="contact__info">
              <div className="surface-card contact__channel">
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="contact__channel-main contact__channel-link"
                >
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Mail size={19} />
                  </span>
                  <span className="contact__channel-text">
                    <span className="contact__channel-label">Email</span>
                    <span className="contact__channel-value">{personalInfo.email}</span>
                  </span>
                </a>
                <button
                  type="button"
                  className="contact__copy-btn"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card contact__channel contact__channel-link"
              >
                <span className="contact__channel-main">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Linkedin size={19} />
                  </span>
                  <span className="contact__channel-text">
                    <span className="contact__channel-label">LinkedIn</span>
                    <span className="contact__channel-value">
                      linkedin.com/in/vaishnavi-t-14599b388
                    </span>
                  </span>
                </span>
                <ExternalLink size={16} color="#94A3B8" aria-hidden="true" />
              </a>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="surface-card contact__channel contact__channel-link"
              >
                <span className="contact__channel-main">
                  <span className="contact__channel-icon" aria-hidden="true">
                    <Github size={19} />
                  </span>
                  <span className="contact__channel-text">
                    <span className="contact__channel-label">GitHub</span>
                    <span className="contact__channel-value">github.com/Vaishnavi-T9523</span>
                  </span>
                </span>
                <ExternalLink size={16} color="#94A3B8" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="surface-card contact-form-card">
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__field">
                  <label htmlFor="contact-name" className="contact-form__label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your full name"
                    className="contact-form__input"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-email" className="contact-form__label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="contact-form__input"
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  />
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-message" className="contact-form__label">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    placeholder="Share internship opportunities, project collaborations, or questions..."
                    className="contact-form__textarea"
                    value={formState.message}
                    onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  />
                </div>

                {status.type !== 'idle' && (
                  <div
                    role="status"
                    className={`contact-form__notice contact-form__notice--${status.type}`}
                  >
                    <p>{status.message}</p>
                    {status.mailtoHref && (
                      <a href={status.mailtoHref} className="contact-form__fallback-link">
                        Open pre-filled email draft
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn btn--primary"
                  disabled={isSubmitting}
                >
                  <Send size={16} />
                  {isSubmitting
                    ? 'Sending...'
                    : FORMSPREE_ENDPOINT
                      ? 'Send Message'
                      : 'Compose Email Message'}
                </button>

                {!FORMSPREE_ENDPOINT && (
                  <p className="contact-form__hint">
                    Direct email delivery via your mail client. (Optional Formspree HTTPS endpoint
                    can be enabled via <code>VITE_FORMSPREE_ENDPOINT</code>.)
                  </p>
                )}
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
