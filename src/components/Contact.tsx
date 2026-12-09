import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { motion, useReducedMotion } from 'motion/react';
import { Code, ExternalLink, Github, Linkedin, Mail, MessageSquare, Send } from 'lucide-react';
import { profileData, socialLinks } from '../data/portfolioData';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-violet-300';

const socialIcons: Record<string, typeof Mail> = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  leetcode: Code,
};

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export function Contact() {
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');

  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedbackMessage('Please fill out your name, email, and message before sending.');
      return;
    }

    setIsSubmitting(true);
    setStatus('idle');
    setFeedbackMessage('');

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('Email service is not configured right now. Please reach out directly via email.');
      }

      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: trimmedName,
          from_email: trimmedEmail,
          message: trimmedMessage,
          time: new Date().toLocaleString(),
        },
        publicKey
      );

      if (result.status === 200) {
        setStatus('success');
        setFeedbackMessage('Message sent successfully! I will get back to you within 24–48 hours.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(`Unable to send message (status ${result.status}). Please email me directly.`);
      }
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Unable to send message. Please reach out via email directly.';
      setStatus('error');
      setFeedbackMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="mb-16 text-center"
        >
          <p className="mb-2 font-mono text-[12px] font-semibold tracking-[.18em] text-violet-300">03 / CONTACT</p>
          <h2
            id="contact-title"
            className="mb-4 bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-4xl font-bold text-transparent md:text-5xl"
          >
            Let&apos;s Connect
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-300">
            Open to AI/software engineering roles, research collaborations, and building impactful products.
          </p>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="rounded-xl border border-[#30334c] bg-[#111525]/90 p-6 backdrop-blur-sm sm:p-8">
            <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
              <MessageSquare className="text-blue-400" size={20} aria-hidden="true" />
              <span>Send a Message</span>
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-slate-200">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  maxLength={120}
                  required
                  className={`min-h-[44px] w-full rounded-lg border border-[#343a56] bg-[#0b0e1a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-violet-400 ${focusRing}`}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-200">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  maxLength={160}
                  required
                  className={`min-h-[44px] w-full rounded-lg border border-[#343a56] bg-[#0b0e1a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-violet-400 ${focusRing}`}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-200">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  maxLength={2000}
                  required
                  className={`w-full resize-none rounded-lg border border-[#343a56] bg-[#0b0e1a] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:border-violet-400 ${focusRing}`}
                />
              </div>

              {status !== 'idle' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border px-4 py-3 text-sm ${
                    status === 'success'
                      ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-200'
                      : 'border-red-400/40 bg-red-500/10 text-red-200'
                  }`}
                >
                  {feedbackMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 px-5 text-sm font-semibold text-white transition-opacity hover:from-blue-600 hover:to-purple-600 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
              >
                <Send size={16} aria-hidden="true" />
                {isSubmitting ? 'Sending...' : 'Launch Message'}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white">Connect With Me</h3>
            <div className="space-y-3">
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.id] ?? Mail;
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex min-h-[60px] items-center justify-between gap-4 rounded-xl border border-[#30334c] bg-[#111525]/85 p-4 transition-colors hover:border-blue-400/60 ${focusRing}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="rounded-full bg-violet-500/20 p-2.5 text-violet-300">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">{social.label}</div>
                        <div className="text-xs text-slate-300">{social.handle}</div>
                      </div>
                    </div>
                    <ExternalLink
                      size={15}
                      aria-hidden="true"
                      className="text-slate-400 transition-colors group-hover:text-white"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <footer className="mt-16 border-t border-[#242638] pt-8 text-center">
          <p className="text-sm text-slate-400">
            © 2026 {profileData.fullName}. Built with React, TypeScript &amp; Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  );
}
