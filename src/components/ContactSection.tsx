import React, {useState} from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import {PROFILE} from '../data/profile';

interface ContactSectionProps {
  onOpenResume: () => void;
  onPlayTone: (type?: 'click' | 'boot' | 'confirm') => void;
}

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenResume,
  onPlayTone,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const isEndpointConfigured = Boolean(FORMSPREE_ENDPOINT && FORMSPREE_ENDPOINT.trim().length > 0);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `VLSI / RTL Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`,
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onPlayTone('click');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setFeedback('Please complete your name, email address, and message.');
      return;
    }

    if (!isEndpointConfigured) {
      window.location.href = buildMailtoHref();
      setStatus('sent');
      setFeedback(
        'Direct email draft opened in your mail client. (Form backend requires VITE_FORMSPREE_ENDPOINT to send in-browser.)',
      );
      return;
    }

    setStatus('submitting');
    setFeedback('');

    try {
      const res = await fetch(FORMSPREE_ENDPOINT!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({name, email, message}),
      });

      if (res.ok) {
        onPlayTone('confirm');
        setStatus('sent');
        setFeedback('Transmission complete. Thank you for reaching out.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
        setFeedback(
          'Form service returned an error. Please use the direct email link instead.',
        );
      }
    } catch {
      setStatus('error');
      setFeedback('Network error while sending. Please email directly via the link.');
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      onPlayTone('click');
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8"
    >
      <div className="mb-8">
        <p className="font-mono text-sm tracking-wider text-[#39FF88]">
          05. Communication Terminal
        </p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl">
          CONTACT: SUMAN KISHORE BEHERA
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Channels Panel */}
        <div className="flex flex-col justify-between retro-window p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-xs font-bold text-[#22D3EE]">
              Direct Channels
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
              Open to entry-level opportunities, internships, and technical discussions in RTL Design, Digital Verification, and VLSI Engineering.
            </p>

            <div className="mt-6 space-y-3">
              {/* Email */}
              <div className="flex items-center justify-between gap-2 border-2 border-[#1E2D42] bg-[#060A0F] p-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3 text-sm text-[#E8F1F8] hover:text-[#39FF88]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#39FF88]" aria-hidden="true" />
                  <span className="font-mono text-sm truncate">
                    {PROFILE.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#263B56] bg-[#0B121C] text-[#94A3B8] hover:border-[#39FF88] hover:text-[#39FF88] cursor-pointer"
                >
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-[#39FF88]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border-2 border-[#1E2D42] bg-[#060A0F] p-3 font-mono text-sm text-[#E8F1F8] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Github className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <span className="truncate">github.com/sumankishorebehera9040-png</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 border-2 border-[#1E2D42] bg-[#060A0F] p-3 font-mono text-sm text-[#E8F1F8] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                  <span>LinkedIn Profile</span>
                </span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>

              {/* Resume */}
              <button
                type="button"
                onClick={() => {
                  onPlayTone('click');
                  onOpenResume();
                }}
                className="retro-btn flex w-full items-center justify-between gap-3 border-[#FFB000] bg-[#FFB000]/10 p-3 font-display text-xs font-bold text-[#FFB000] hover:bg-[#FFB000] hover:text-[#060A0F] cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>View &amp; Download Resume</span>
                </span>
                <span className="font-mono text-xs">TXT / PDF</span>
              </button>
            </div>
          </div>

          <p className="mt-6 border-t-2 border-[#1E2D42] pt-4 font-mono text-xs text-[#64748B]">
            Location: {PROFILE.location} · B.Tech Electronics Engineering (BCET)
          </p>
        </div>

        {/* Communication Form Terminal */}
        <div className="retro-window lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#263B56] bg-[#101C2B] px-5 py-3">
            <span className="font-display text-xs font-bold text-[#E8F1F8]">
              Transmit Message
            </span>
            <span className="font-mono text-xs text-[#94A3B8]">
              {isEndpointConfigured
                ? 'Backend Form Endpoint Active'
                : 'Mailto Mode (Configure VITE_FORMSPREE_ENDPOINT)'}
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6" noValidate>
            {!isEndpointConfigured && (
              <div className="flex items-start gap-2.5 border-2 border-[#FFB000]/45 bg-[#FFB000]/8 p-3 text-xs leading-relaxed text-[#FCD34D]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FFB000]" aria-hidden="true" />
                <span>
                  Direct form submission requires configuring{' '}
                  <code className="font-mono text-[#F8FAFC]">VITE_FORMSPREE_ENDPOINT</code>{' '}
                  in your environment. Submitting below will validate your fields and open a pre-filled email to{' '}
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="underline hover:text-[#F8FAFC]"
                  >
                    {PROFILE.email}
                  </a>
                  .
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-sm text-[#CBD5E1]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or Engineer Name"
                  className="w-full border-2 border-[#1E2D42] bg-[#060A0F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-[#39FF88] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-sm text-[#CBD5E1]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full border-2 border-[#1E2D42] bg-[#060A0F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-[#39FF88] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-sm text-[#CBD5E1]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share opportunity details, role information, or technical questions..."
                className="w-full resize-y border-2 border-[#1E2D42] bg-[#060A0F] px-3.5 py-2.5 text-sm text-[#F8FAFC] placeholder-[#475569] focus:border-[#39FF88] focus:outline-none"
              />
            </div>

            {feedback && (
              <p
                role="status"
                className={`font-mono text-xs ${
                  status === 'error' ? 'text-[#FF6B2B]' : 'text-[#39FF88]'
                }`}
              >
                {feedback}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="retro-btn inline-flex min-h-[44px] items-center gap-2 border-[#39FF88] bg-[#39FF88] px-5 py-2.5 font-display text-xs font-bold text-[#060A0F] hover:bg-[#6EE7B7] disabled:opacity-60 whitespace-nowrap cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                {isEndpointConfigured
                  ? status === 'submitting'
                    ? 'Sending...'
                    : 'Send Message'
                  : 'Open Email Draft'}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="retro-btn inline-flex min-h-[44px] items-center gap-2 border-[#263B56] bg-[#0B121C] px-4 py-2.5 font-display text-xs font-bold text-[#CBD5E1] hover:border-[#22D3EE] hover:text-[#22D3EE] whitespace-nowrap"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Direct Mailto Link
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
