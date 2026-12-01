import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send, Loader2, CheckCircle2, AlertCircle, FileDown } from 'lucide-react';
import { useThemeStore } from '../../store/themeStore';
import { sendContactMessage, mailtoFor } from '../../lib/sendMessage';
import { usePageMeta } from '../../hooks/usePageMeta';
import { PageHero } from '../layout/PageHero';
import { contact } from '../../data/profile';

// Messages are delivered by Web3Forms (https://web3forms.com) — no server needed.

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMPTY: Fields = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!EMAIL_RE.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.';
  if (f.message.trim().length < 20) e.message = 'Please write at least 20 characters so I can understand your request.';
  return e;
}

const ContactPage: React.FC = () => {
  const { isDark } = useThemeStore();
  usePageMeta(
    'Contact',
    'Contact Sijan Kasalawat for freelance projects, full-time roles or collaboration in full-stack development and data analytics. Based in Bhaktapur, Nepal.'
  );

  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [fallbackHref, setFallbackHref] = useState('');
  const [botcheck, setBotcheck] = useState(false);
  const uid = useId();

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [key]: e.target.value };
    setFields(next);
    if (touched[key]) setErrors(validate(next));
    if (status === 'error' || status === 'success') setStatus('idle');
  };

  const blur = (key: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [key]: true }));
    setErrors(validate(fields));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(found).length) {
      document.getElementById(`${uid}-${Object.keys(found)[0]}`)?.focus();
      return;
    }

    setStatus('submitting');
    const result = await sendContactMessage({ ...fields, botcheck });
    if (result.ok) {
      setStatus('success');
      setServerMessage("Thanks — your message has been sent. I'll get back to you soon.");
      setFields(EMPTY);
      setTouched({});
      setErrors({});
    } else {
      if (import.meta.env.DEV) console.warn('Contact form send failed:', result.message);
      setStatus('error');
      // Keep what they typed and give them a one-click way to send it anyway.
      setFallbackHref(mailtoFor(fields));
      setServerMessage(
        result.needsActivation
          ? "The message service is still being set up, so this couldn't be delivered yet. Your text is kept — send it with your email app instead:"
          : "Sorry, your message couldn't be sent right now. Your text is kept — try again, or send it with your email app:"
      );
    }
  };

  const inputClass = (key: keyof Fields) =>
    `w-full rounded-xl border-2 px-4 py-3.5 transition-all focus:outline-none focus:ring-2 ${errors[key] && touched[key]
      ? 'border-red-500 focus:ring-red-500/30'
      : isDark
        ? 'border-zinc-700 focus:border-blue-500 focus:ring-blue-500/30'
        : 'border-zinc-200 focus:border-zinc-900 focus:ring-zinc-900/10'
    } ${isDark ? 'bg-zinc-800 text-white placeholder:text-zinc-500' : 'bg-white text-zinc-900 placeholder:text-zinc-400'}`;

  const field = (key: keyof Fields, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={`${uid}-${key}`} className={`mb-2 block text-sm font-semibold ${isDark ? 'text-zinc-300' : 'text-zinc-700'}`}>
        {label} <span className="text-red-500" aria-hidden>*</span>
      </label>
      {el}
      <AnimatePresence>
        {errors[key] && touched[key] && (
          <motion.p
            id={`${uid}-${key}-error`}
            className="mt-2 flex items-center gap-1.5 text-sm text-red-500"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden /> {errors[key]}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );

  const aria = (key: keyof Fields) => ({
    id: `${uid}-${key}`,
    name: key,
    value: fields[key],
    onChange: update(key),
    onBlur: blur(key),
    'aria-invalid': !!(errors[key] && touched[key]),
    'aria-describedby': errors[key] && touched[key] ? `${uid}-${key}-error` : undefined,
    className: inputClass(key),
    disabled: status === 'submitting',
  });

  const details = [
    { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
    { icon: Phone, label: 'Phone', value: contact.phone, href: contact.phoneHref },
    { icon: MapPin, label: 'Location', value: contact.location, href: undefined },
  ];
  const socials = [
    { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
    { icon: Github, label: 'GitHub', href: contact.github },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Build Something Together."
        description="Open to freelance projects, full-time opportunities and collaborations in full-stack development and data analytics. Tell me what you're working on — I'll reply as soon as I can."
      />

      <section className={`px-4 sm:px-6 py-16 md:py-24 ${isDark ? 'bg-zinc-950' : 'bg-white'}`}>
        <div className="container mx-auto max-w-6xl grid gap-10 lg:grid-cols-[1fr_380px] lg:gap-14 items-start">
          {/* Form */}
          <motion.div
            className={`min-w-0 rounded-3xl border p-5 sm:p-8 md:p-10 shadow-xl ${isDark ? 'bg-zinc-900 border-zinc-800' : 'bg-white border-zinc-200'}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h2 className={`text-2xl sm:text-3xl font-brawler ${isDark ? 'text-white' : 'text-zinc-900'}`}>Send a message</h2>
            <p className={`mt-2 mb-8 text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>All fields are required.</p>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                {field('name', 'Your name', <input type="text" autoComplete="name" placeholder="Jane Doe" {...aria('name')} />)}
                {field('email', 'Email address', <input type="email" autoComplete="email" placeholder="jane@company.com" {...aria('email')} />)}
              </div>
              {field('subject', 'Subject', <input type="text" placeholder="Freelance project, job opportunity…" {...aria('subject')} />)}
              {field('message', 'Message', <textarea rows={6} placeholder="Tell me about your project, timeline and goals…" {...aria('message')} className={`${inputClass('message')} resize-y min-h-[140px]`} />)}

              {/* Honeypot: hidden from people, catches bots */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
              />

              <div aria-live="polite">
                <AnimatePresence mode="wait">
                  {(status === 'success' || status === 'error') && (
                    <motion.div
                      key={status}
                      role={status === 'error' ? 'alert' : 'status'}
                      className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${status === 'success'
                        ? 'border-green-500/30 bg-green-500/10 text-green-600 dark:text-green-400'
                        : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'
                        }`}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                    >
                      {status === 'success'
                        ? <CheckCircle2 className="mt-0.5 w-5 h-5 shrink-0" aria-hidden />
                        : <AlertCircle className="mt-0.5 w-5 h-5 shrink-0" aria-hidden />}
                      <span>
                        {serverMessage}
                        {status === 'error' && fallbackHref && (
                          <a href={fallbackHref} className="mt-2 flex w-fit items-center gap-2 rounded-lg bg-red-600 px-3 py-1.5 font-semibold text-white hover:bg-red-700">
                            <Mail className="w-4 h-4" aria-hidden /> Open in my email app
                          </a>
                        )}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                className={`group flex w-full items-center justify-center gap-2 rounded-xl px-6 py-4 font-semibold text-white shadow-lg transition-colors disabled:cursor-not-allowed disabled:opacity-70 ${isDark ? 'bg-blue-600 hover:bg-blue-700' : 'bg-zinc-900 hover:bg-zinc-800'}`}
                whileHover={status === 'submitting' ? undefined : { y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'submitting' ? (
                  <><Loader2 className="w-5 h-5 animate-spin" aria-hidden /> Sending…</>
                ) : (
                  <>Send message <Send className="w-5 h-5 transition-transform group-hover:translate-x-1" aria-hidden /></>
                )}
              </motion.button>
            </form>
          </motion.div>

          {/* Details */}
          <motion.aside
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {details.map(({ icon: Icon, label, value, href }) => {
              const inner = (
                <>
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${isDark ? 'bg-blue-600 text-white' : 'bg-zinc-900 text-white'}`}>
                    <Icon className="w-5 h-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className={`block text-sm ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>{label}</span>
                    <span className={`block font-semibold [overflow-wrap:anywhere] ${isDark ? 'text-white' : 'text-zinc-900'}`}>{value}</span>
                  </span>
                </>
              );
              const cls = `group flex items-center gap-4 rounded-2xl border p-4 sm:p-5 transition-all ${isDark ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-50 border-zinc-200'} ${href ? (isDark ? 'hover:border-blue-600/60 hover:-translate-y-0.5' : 'hover:border-zinc-400 hover:-translate-y-0.5') : ''}`;
              return href
                ? <a key={label} href={href} className={cls}>{inner}</a>
                : <div key={label} className={cls}>{inner}</div>;
            })}

            <div className="pt-4">
              <h3 className={`mb-3 font-semibold ${isDark ? 'text-white' : 'text-zinc-900'}`}>Connect with me</h3>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border transition-colors ${isDark ? 'border-zinc-800 bg-zinc-900 text-white hover:bg-blue-600 hover:border-blue-600' : 'border-zinc-200 bg-white text-zinc-900 hover:bg-zinc-900 hover:text-white'}`}
                    whileHover={{ y: -3 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>

            <a
              href={contact.cv}
              download="Sijan-Kasalawat-CV.pdf"
              className={`group flex items-center justify-center gap-2 rounded-2xl border px-5 py-3 font-semibold transition-colors ${isDark ? 'border-zinc-700 text-white hover:border-blue-500 hover:text-blue-400' : 'border-zinc-300 text-zinc-900 hover:border-zinc-900'}`}
            >
              <FileDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" aria-hidden /> Download my CV (PDF)
            </a>

            <div className="inline-flex items-center gap-3 rounded-2xl border border-green-500/20 bg-green-500/10 px-5 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" aria-hidden />
              <span className="text-sm font-medium text-green-600 dark:text-green-400">Available for freelance & full-time work</span>
            </div>
          </motion.aside>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
