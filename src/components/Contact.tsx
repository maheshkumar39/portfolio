import { useState } from 'react';
import { ArrowRight, CheckCircle, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import SectionLabel from './SectionLabel';
import CropMarks from './CropMarks';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'maheshkprem@gmail.com',
    href: 'mailto:maheshkprem@gmail.com',
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '0323-3866856',
    href: 'tel:03233866856',
    external: false,
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Islamabad, Pakistan',
    href: 'https://www.google.com/maps/search/?api=1&query=Islamabad%2C%20Pakistan',
    external: true,
  },
];

const socials = [
  {
    icon: GitHubIcon,
    label: 'GitHub',
    href: 'https://github.com/maheshkumar39',
    username: 'maheshkumar39',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/mahesh-kumar-912828209',
    username: 'mahesh-kumar-912828209',
  },
];

export default function Contact() {
  const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
  const { ref, visible } = useInView();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!WEB3FORMS_KEY) {
      setErrorMessage('Missing Web3Forms key. Add VITE_WEB3FORMS_ACCESS_KEY in .env.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        access_key: WEB3FORMS_KEY,
        subject: formState.subject.trim() || 'Portfolio Contact',
        from_name: formState.name,
        from_email: formState.email,
        message: formState.message,
      };

      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message.');
      }

      setSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-x-clip bg-ink py-12 sm:py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] grid-proof" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 halftone opacity-[0.1]" aria-hidden="true" />

      <div ref={ref} className="page-pad relative">
        <div className={visible ? 'reveal is-visible' : 'reveal'}>
          <SectionLabel mark="Plate 06" tone="proof">
            Next press
          </SectionLabel>
          <h2
            className="mobile-spine mt-4 max-w-2xl font-display text-[clamp(1.65rem,7vw,3.75rem)] font-extrabold leading-[0.95] tracking-tight text-proof"
            data-plate="06"
          >
            File a job brief —
            <span className="text-signal"> I'll quote a plan.</span>
          </h2>
          <p className="mt-5 max-w-lg text-sm text-proof/55 sm:text-base">
            Need a React Native or web product people actually enjoy? Send the brief — I'll propose a practical plan.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-5 sm:mt-12 lg:mt-14 lg:grid-cols-2 lg:gap-8">
          <div className={`order-2 min-w-0 space-y-4 lg:order-1 ${visible ? 'reveal is-visible' : 'reveal'}`} style={{ ['--press-delay']: '140ms' } as React.CSSProperties}>
            <div className="relative overflow-hidden border-2 border-proof/25 bg-ink-soft p-4 sm:p-6 md:p-8">
              <CropMarks tone="proof" className="opacity-40" />
              <div className="relative z-[1] min-w-0">
                <h3 className="font-display text-xl font-bold text-proof sm:text-2xl">Shop contacts</h3>
                <p className="mt-2 text-sm leading-relaxed text-proof/55">
                  Open to freelance and full-time. Best fit: MVPs, product revamps, performance-focused app work.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {['MVP Build', 'React Native App', 'Web Dashboard', 'Product Revamp'].map(
                    (service) => (
                      <span
                        key={service}
                        className="border-2 border-mark/50 bg-mark/10 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-wider text-mark sm:px-3"
                      >
                        {service}
                      </span>
                    )
                  )}
                </div>

                <div className="mt-6 space-y-3">
                  {contactInfo.map(({ icon: Icon, label, value, href, external }) => (
                    <a
                      key={label}
                      href={href}
                      target={external ? '_blank' : undefined}
                      rel={external ? 'noreferrer' : undefined}
                      className="group flex min-w-0 items-center gap-3 border-2 border-proof/15 p-3 transition-colors hover:border-signal hover:bg-signal/5 sm:gap-4 sm:p-3.5"
                    >
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center bg-signal text-ink sm:h-11 sm:w-11">
                        <Icon size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-proof/40">
                          {label}
                        </div>
                        <div className="truncate text-sm font-medium text-proof group-hover:text-signal sm:whitespace-normal sm:break-words sm:text-base">
                          {value}
                        </div>
                      </div>
                      <ArrowRight
                        size={16}
                        className="ml-auto hidden flex-shrink-0 text-proof/30 transition-all group-hover:translate-x-1 group-hover:text-signal sm:block"
                      />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-2 border-proof/25 bg-ink-soft p-4 shadow-stamp-sm sm:p-5 md:p-6">
              <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-proof/40">
                Find me online
              </h4>
              <div className="mt-4 space-y-2">
                {socials.map(({ icon: Icon, label, href, username }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-w-0 items-center gap-3 border-2 border-proof/10 p-3 transition-colors hover:border-process"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-proof/5">
                      <Icon size={15} className="text-proof/50 group-hover:text-proof" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[10px] text-proof/35">{label}</div>
                      <div className="truncate text-sm text-proof/80 group-hover:text-proof">
                        {username}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div className="proof-led is-live flex items-start gap-3 border-2 border-mark bg-mark px-3 py-3.5 text-ink shadow-stamp-sm sm:items-center sm:px-4">
              <span className="mt-1 h-3 w-3 flex-shrink-0 animate-ink-pulse bg-signal sm:mt-0" aria-hidden="true" />
              <div className="min-w-0">
                <div className="font-display text-sm font-bold sm:text-base">Press open · new jobs welcome</div>
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink/60">
                  Typically replies within 24 hours
                </div>
              </div>
            </div>
          </div>

          <div className={`order-1 min-w-0 lg:order-2 ${visible ? 'reveal is-visible' : 'reveal'}`} style={{ ['--press-delay']: '80ms' } as React.CSSProperties}>
            <div>
              <div className="relative overflow-hidden border-2 border-proof bg-proof p-4 text-ink sm:p-6 sm:shadow-[6px_6px_0_0_#FF2D1B] md:p-8">
                <CropMarks draw={visible} className="opacity-30" />

                {submitted ? (
                  <div className="relative z-[1] flex flex-col items-center py-12 text-center stamp-slam sm:py-14" role="status">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center border-2 border-ink bg-mark shadow-stamp-sm">
                      <CheckCircle size={28} className="text-ink" />
                    </div>
                    <h3 className="font-display text-2xl font-bold">Brief received</h3>
                    <p className="mt-2 max-w-xs text-sm text-mute">
                      Ticket filed. I'll get back with a practical plan soon.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="mt-6 font-mono text-xs uppercase tracking-wider text-process underline"
                    >
                      File another
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="relative z-[1] space-y-5" noValidate={false}>
                    <div className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink/15 pb-4">
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                          Intake ticket
                        </div>
                        <h3 className="mt-1 font-display text-xl font-bold sm:text-2xl">Send a job brief</h3>
                      </div>
                      <span className="border-2 border-ink bg-ink px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-mark">
                        Form · 06
                      </span>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="min-w-0">
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-mute"
                        >
                          Client name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          value={formState.name}
                          onChange={handleChange}
                          required
                          autoComplete="name"
                          placeholder="Jane Doe"
                          className="input-sheet"
                        />
                      </div>
                      <div className="min-w-0">
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-mute"
                        >
                          Reply-to
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          value={formState.email}
                          onChange={handleChange}
                          required
                          autoComplete="email"
                          placeholder="jane@company.com"
                          className="input-sheet"
                        />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-subject"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-mute"
                      >
                        Job title
                      </label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        value={formState.subject}
                        onChange={handleChange}
                        required
                        placeholder="MVP / App revamp / Dashboard"
                        className="input-sheet"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block font-mono text-[10px] uppercase tracking-wider text-mute"
                      >
                        Brief
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        value={formState.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Product, timeline, goals, constraints..."
                        className="input-sheet resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      data-magnetic
                      data-magnetic-strength="0.1"
                      className={`btn-ink magnetic w-full disabled:cursor-not-allowed disabled:opacity-60 ${
                        loading ? 'stamp-slam' : ''
                      }`}
                      aria-busy={loading}
                    >
                      {loading ? (
                        <>
                          <span
                            className="h-4 w-4 animate-spin rounded-full border-2 border-proof/30 border-t-proof"
                            aria-hidden="true"
                          />
                          Filing...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send to press
                        </>
                      )}
                    </button>

                    {errorMessage && (
                      <p className="break-words font-mono text-xs text-signal" role="alert">
                        {errorMessage}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  );
}
