import { useState } from 'react';
import { Mail, Phone, Send, MapPin, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { profile } from '../data';
import { useInView } from '../hooks/useInView';
import { Github, Linkedin } from '../utils/Icons';

type SubmitStatus = 'idle' | 'sending' | 'sent' | 'error';

export default function Contact() {
  const { ref, inView } = useInView<HTMLDivElement>();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          message: form.message,
          subject: `Portfolio Contact from ${form.name}`,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setStatus('idle'), 4000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'subramanian-anand', href: profile.linkedin },
    { icon: Github, label: 'GitHub', value: 'subramanianAnand', href: profile.github },
  ];

  const isSending = status === 'sending';

  return (
    <section id="contact" className="relative py-24 px-6">
      <div
        ref={ref}
        className={`max-w-5xl mx-auto section-fade ${inView ? 'visible' : ''}`}
      >
        <div className="text-center mb-16">
          <p className="text-sm font-mono text-green-400 tracking-widest uppercase mb-2">Contact</p>
          <h2 className="text-3xl sm:text-4xl font-bold">Let's Build Together</h2>
          <p className="text-slate-500 mt-3 text-sm max-w-xl mx-auto">
            Have a project in mind or a role to discuss? I'm always open to new opportunities and collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-3">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass glass-hover rounded-xl p-4 flex items-center gap-4 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-green-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 uppercase tracking-wide">{item.label}</p>
                    <p className="text-sm text-slate-200 truncate">{item.value}</p>
                  </div>
                </a>
              );
            })}

            <div className="glass rounded-xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500/20 to-cyan-500/20 flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-green-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wide">Location</p>
                <p className="text-sm text-slate-200">{profile.location}</p>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-4">
            <div>
              <label htmlFor="name" className="text-xs text-slate-400 mb-1.5 block">
                Name
              </label>
              <input
                id="name"
                type="text"
                required
                disabled={isSending}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/50 transition-colors disabled:opacity-50"
                placeholder="Your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="text-xs text-slate-400 mb-1.5 block">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                disabled={isSending}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/50 transition-colors disabled:opacity-50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="text-xs text-slate-400 mb-1.5 block">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                disabled={isSending}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-lg px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-green-500/50 transition-colors resize-none disabled:opacity-50"
                placeholder="Tell me about your project or role..."
              />
            </div>

            {status === 'error' && (
              <p className="text-xs text-red-400 flex items-center gap-1.5">
                <AlertCircle size={14} /> Something went wrong. Please try again or email me directly.
              </p>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="btn-primary w-full py-2.5 rounded-lg text-sm font-medium text-white flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'sending' && (
                <>
                  <Loader2 size={15} className="animate-spin" /> Sending...
                </>
              )}
              {status === 'sent' && (
                <>
                  <CheckCircle2 size={15} /> Message Sent!
                </>
              )}
              {(status === 'idle' || status === 'error') && (
                <>
                  Send Message <Send size={15} />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}