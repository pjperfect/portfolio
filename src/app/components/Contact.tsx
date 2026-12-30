import { useState } from 'react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import { Mail, Send, MapPin } from 'lucide-react';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { contact, emailHref } from '@/config/contact';
import { SectionHeading } from './ui/SectionHeading';
import { fadeUp, staggerContainer, viewportOnce } from './ui/motion';
import { GitHubIcon } from './icons/GitHubIcon';
import { LinkedInIcon } from './icons/LinkedInIcon';

const cards = [
  {
    icon: <Mail size={22} />,
    label: 'Email',
    value: contact.email,
    href: emailHref,
  },
  {
    icon: <LinkedInIcon size={22} />,
    label: 'LinkedIn',
    value: `linkedin.com/in/${contact.linkedinHandle}`,
    href: contact.linkedinUrl,
  },
  {
    icon: <GitHubIcon size={22} />,
    label: 'GitHub',
    value: `github.com/${contact.githubHandle}`,
    href: contact.githubUrl,
  },
  {
    icon: <WhatsAppIcon size={22} />,
    label: 'WhatsApp',
    value: contact.whatsappDisplay,
    href: contact.whatsappHref,
  },
];

const inputBase =
  'w-full px-3.5 py-[11px] bg-surface border-[1.5px] border-accent/20 rounded-lg text-text font-body text-sm outline-none transition-all duration-200 box-border focus:border-accent focus:shadow-[0_0_0_3px_rgba(13,115,119,0.12)]';
const labelStyle = 'block font-body text-xs text-text-dim mb-1.5 tracking-wide';

export function Contact({ surface = false }: { surface?: boolean }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [honeypot, setHoneypot] = useState('');
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) {
      setSent(true);
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setSent(false), 4000);
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS is not configured — missing env var(s):', {
        serviceId,
        templateId,
        publicKey: publicKey ? '(set)' : undefined,
      });
      setSending(false);
      setError(
        'Failed to send your message. Please try again, or reach out directly using the details above.'
      );
      return;
    }

    setSending(true);
    setError(null);
    emailjs
      .send(
        serviceId,
        templateId,
        { from_name: form.name, from_email: form.email, message: form.message },
        publicKey
      )
      .then(() => {
        setSent(true);
        setSending(false);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 4000);
      })
      .catch((err) => {
        console.error(
          'EmailJS error — status:',
          err?.status,
          'text:',
          err?.text,
          'raw:',
          err
        );
        setSending(false);
        setError(
          'Failed to send your message. Please try again, or reach out directly using the details above.'
        );
      });
  };

  return (
    <section id="contact" className={`${surface ? 'bg-surface' : 'bg-bg'} py-16 md:py-20`}>
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-[clamp(80rem,84vw,96rem)] mx-auto px-6 w-full"
      >
        <SectionHeading
          title="Contact"
          subtitle="Let's work together"
          spacing="mb-5"
        />
        <motion.p
          variants={fadeUp}
          className="font-body text-text text-center mb-2 opacity-70 text-[15px]"
        >
          Open to junior software engineering roles, freelance projects and
          collaborations — local and remote.
        </motion.p>
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-1.5 mb-14"
        >
          <MapPin size={13} className="text-accent" />
          <span className="font-body text-[13px] text-accent">
            {contact.location}
          </span>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          {cards.map((c) => (
            <motion.div key={c.label} variants={fadeUp}>
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-2.5 bg-surface rounded-[10px] px-5 py-6 no-underline border border-accent/15 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(13,115,119,0.2)] hover:border-accent/40"
              >
                <span className="w-11.5 h-11.5 rounded-[10px] bg-accent/12 border border-accent/25 flex items-center justify-center text-accent">
                  {c.icon}
                </span>
                <p className="font-display font-bold text-white text-sm">
                  {c.label}
                </p>
                <p className="font-body text-accent text-xs text-center">
                  {c.value}
                </p>
              </a>
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={fadeUp} className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-accent/15" />
          <span className="font-body text-xs text-text-dim whitespace-nowrap">
            or send a message directly
          </span>
          <div className="flex-1 h-px bg-accent/15" />
        </motion.div>

        <motion.form
          variants={fadeUp}
          onSubmit={handleSubmit}
          className="flex flex-col gap-4.5 max-w-230 w-full mx-auto"
        >
          <input
            type="text"
            name="company"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="absolute left-[-9999px] w-px h-px opacity-0 overflow-hidden"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5">
            <div>
              <label className={labelStyle}>Your Name</label>
              <input
                type="text"
                placeholder="Philip Olembo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className={inputBase}
              />
            </div>
            <div>
              <label className={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="pjole.kenya@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className={inputBase}
              />
            </div>
          </div>
          <div>
            <label className={labelStyle}>Message</label>
            <textarea
              placeholder="Tell me about your project or opportunity..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              required
              rows={5}
              className={`${inputBase} resize-y`}
            />
          </div>

          {error && (
            <p role="alert" className="font-body text-sm text-red-400 -mt-1">
              {error}
            </p>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={sending}
              className={`flex items-center gap-2 px-8 py-3.25 text-white border-none rounded-lg font-body text-[15px] font-semibold transition-all duration-200 shadow-[0_4px_16px_rgba(13,115,119,0.3)] ${
                sent ? 'bg-[#1a7a4a]' : 'bg-accent hover:bg-accent-dark'
              } ${sending ? 'cursor-wait opacity-70' : 'cursor-pointer'}`}
            >
              <Send size={15} />
              {sent ? 'Message Sent!' : sending ? 'Sending…' : 'Send Message'}
            </button>
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
}
