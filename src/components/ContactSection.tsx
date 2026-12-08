import { FormEvent, useState } from 'react';
import { RevealSection } from './RevealSection';

interface FormStatus {
  type: 'idle' | 'error' | 'success';
  message: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<FormStatus>({ type: 'idle', message: '' });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const formData = new FormData(e.currentTarget);
    const website = String(formData.get('website') ?? '');
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!name.trim() || !emailValid || !brief.trim()) {
      setStatus({
        type: 'error',
        message: 'Please complete your name, valid email, and brief.',
      });
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: 'idle', message: '' });
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), message: brief.trim(), website }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error || 'Your message could not be saved. Please try again.');

      setStatus({ type: 'success', message: 'Thanks. Your message has been saved.' });
      setName('');
      setEmail('');
      setBrief('');
    } catch (error) {
      setStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Your message could not be saved. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <RevealSection
      id="contact"
      className="py-section-mobile md:py-section max-w-7xl mx-auto px-gutter-md md:px-gutter-lg"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-gutter-xl">
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col gap-5 md:gap-6">
          <span className="font-label text-label-md text-light-primary dark:text-dark-primary uppercase tracking-widest">
            Get in Touch
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface dark:text-dark-on-surface text-balance">
            Have a project in mind?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose">
            I work on business software, backend workflows and the systems teams use every day.
          </p>

          <div className="flex flex-col gap-3 pt-2">
            <a
              href="mailto:indunildhanaranga@gmail.com"
              className="flex items-center gap-3 text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors w-fit"
            >
              <span
                className="material-symbols-outlined text-light-primary dark:text-dark-primary"
                aria-hidden="true"
              >
                mail
              </span>
              <span className="font-body text-body-md">indunildhanaranga@gmail.com</span>
            </a>
            <a
              href="tel:+94766004814"
              className="flex items-center gap-3 text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors w-fit"
            >
              <span className="material-symbols-outlined text-light-primary dark:text-dark-primary" aria-hidden="true">
                call
              </span>
              <span className="font-body text-body-md">+94 76 600 4814</span>
            </a>
            <a
              href="https://www.linkedin.com/in/indunildhanaranga"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-light-on-surface dark:text-dark-on-surface hover:text-light-primary dark:hover:text-dark-primary transition-colors w-fit"
              aria-label="Visit Indunil Dhanaranga on LinkedIn (opens in a new tab)"
            >
              <span className="w-5 h-5 rounded-sm bg-[#0A66C2] text-white font-bold text-[12px] leading-5 text-center" aria-hidden="true">
                in
              </span>
              <span className="font-body text-body-md">LinkedIn profile</span>
            </a>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-lg bg-light-surface-container/80 dark:bg-dark-surface-container/75 backdrop-blur-xl border border-light-outline-variant dark:border-dark-outline-variant p-5 md:p-8 flex flex-col gap-5"
          >
            <label aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
              Leave this field empty
              <input name="website" type="text" tabIndex={-1} autoComplete="off" />
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-2">
                <span className="font-body text-label-lg">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30 focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-2">
                <span className="font-body text-label-lg">Email Address</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3.5 text-[20px] text-light-on-surface-variant dark:text-dark-on-surface-variant pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    inputMode="email"
                    className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant pl-11 pr-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30 focus:outline-none"
                  />
                </div>
              </label>
            </div>

            <label className="flex flex-col gap-2">
              <span className="font-body text-label-lg">Project Brief</span>
              <textarea
                rows={4}
                required
                value={brief}
                onChange={(e) => setBrief(e.target.value)}
                placeholder="What would you like to discuss?"
                className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant px-4 py-3 font-body text-body-md text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:border-neon-cyan focus:ring-2 focus:ring-neon-cyan/30 focus:outline-none"
              />
            </label>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <span
                role="status"
                className={`font-label text-label-md ${
                  status.type === 'error'
                    ? 'text-error'
                    : status.type === 'success'
                      ? 'text-success'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {status.message}
              </span>

              <button
                type="submit"
                className="metallic-sweep w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-body text-label-lg font-semibold whitespace-nowrap shadow-[0_0_24px_rgba(0,229,255,0.32)] hover:brightness-110 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan transition-transform duration-state-change ease-state-change"
              >
                <span>{isSubmitting ? 'Saving…' : 'Send Message'}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  send
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </RevealSection>
  );
}
