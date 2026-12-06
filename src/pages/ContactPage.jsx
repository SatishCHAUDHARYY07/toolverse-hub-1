import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    document.title = 'Contact Us | ToolVerse';
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setFeedback({ type: 'error', text: data.error || 'Failed to send message.' });
      } else {
        setFeedback({
          type: 'success',
          text: `${data.message} Reference ID: ${data.ticketId}`,
        });
        setForm({ name: '', email: '', subject: 'General Inquiry', message: '' });
      }
    } catch {
      setFeedback({ type: 'error', text: 'Unable to reach server. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Info Panel */}
        <div className="rounded-3xl bg-slate-900 p-8 text-white">
          <h1 className="text-2xl font-extrabold">Contact ToolVerse</h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Questions about our calculators, partnership inquiries, bug reports, or privacy requests?
            Send us a message and our team will reply promptly.
          </p>

          <div className="mt-8 space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 text-indigo-400" />
              <div>
                <p className="font-semibold">Email Support</p>
                <a
                  href="mailto:satishchaudharyy07@gmail.com"
                  className="text-slate-300 hover:text-white transition break-all"
                >
                  satishchaudharyy07@gmail.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 text-indigo-400" />
              <div>
                <p className="font-semibold">Open Timing</p>
                <p className="text-slate-300">Open 24/7</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 text-indigo-400" />
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-slate-300">Bhilai, Chhattisgarh</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form Panel */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-900">Send Us a Message</h2>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-semibold text-slate-700">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Aarav Sharma"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Subject</label>
              <select
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option>General Inquiry</option>
                <option>Tool Feedback / Feature Request</option>
                <option>Bug Report</option>
                <option>Advertising / Business Partnership</option>
                <option>Privacy / Legal Inquiry</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700">Message</label>
              <textarea
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us how we can help..."
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            {feedback && (
              <div
                className={`flex items-start gap-2 rounded-xl p-4 text-sm ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {feedback.type === 'success' && <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />}
                <span>{feedback.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
            >
              <Send className="h-4 w-4" />
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
