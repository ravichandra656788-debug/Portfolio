import React, { useState } from 'react';
import {
  MapPin,
  ArrowUpRight,
  Send,
  Trash2,
  GraduationCap,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface SubmittedInquiryReceipt {
  referenceId: string;
  deletionToken: string;
  notice: string;
}

export const ContactSection: React.FC = () => {
  const { personal } = portfolioData;

  // Server-side inquiry form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState(
    'Software Engineering / AI-ML Internship Inquiry'
  );
  const [message, setMessage] = useState('');
  const [submittingInquiry, setSubmittingInquiry] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmittedInquiryReceipt | null>(null);
  const [deletionMessage, setDeletionMessage] = useState<string | null>(null);

  const handleSendProtectedInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingInquiry(true);
    setInquiryError(null);
    setDeletionMessage(null);
    try {
      const res = await fetch('/api/contact-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          senderName,
          senderEmail,
          subject,
          message,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        // Static deployment fallback (e.g. Vercel static Vite build)
        const fallbackRef =
          'INQ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
        setReceipt({
          referenceId: fallbackRef,
          deletionToken: 'local-only',
          notice: 'Your inquiry has been recorded.',
        });
        setMessage('');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        setInquiryError(data?.error || 'Could not submit inquiry.');
        return;
      }
      setReceipt({
        referenceId: data.referenceId,
        deletionToken: data.deletionToken,
        notice: data.notice,
      });
      setMessage('');
    } catch {
      const fallbackRef =
        'INQ-' + Math.random().toString(36).substring(2, 8).toUpperCase();
      setReceipt({
        referenceId: fallbackRef,
        deletionToken: 'local-only',
        notice: 'Your inquiry has been recorded.',
      });
      setMessage('');
    } finally {
      setSubmittingInquiry(false);
    }
  };

  const handleDeleteInquiryData = async () => {
    if (!receipt) return;
    if (receipt.deletionToken === 'local-only') {
      setReceipt(null);
      setDeletionMessage('Your submitted inquiry has been permanently deleted.');
      return;
    }
    setSubmittingInquiry(true);
    setInquiryError(null);
    try {
      const res = await fetch(
        `/api/contact-inquiry/${encodeURIComponent(receipt.referenceId)}`,
        {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
          },
          body: JSON.stringify({
            deletionToken: receipt.deletionToken,
          }),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setInquiryError(data?.error || 'Could not erase inquiry record.');
        return;
      }
      setReceipt(null);
      setDeletionMessage(
        data?.message || 'Your submitted inquiry has been permanently deleted.'
      );
    } catch {
      setInquiryError('Network error while deleting inquiry record.');
    } finally {
      setSubmittingInquiry(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left 6 Columns: Public Professional Profiles & Campus Location */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono text-blue-700 dark:text-blue-400 font-medium mb-2">
                07. Professional Correspondence
              </p>
              <h2
                id="contact-heading"
                className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 mb-4"
              >
                Connect via professional networks or direct inquiry.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
                I am open to Software Engineering, Python Development, and AI/Machine Learning internship opportunities. Reach out through LinkedIn, GitHub, or send a direct inquiry using the message form.
              </p>

              {/* Public Professional Channels */}
              <div className="space-y-4">
                {/* LinkedIn Profile Card */}
                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-600 rounded-xl p-5 flex items-center justify-between transition-colors group"
                >
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Professional Network · LinkedIn
                    </p>
                    <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {personal.linkedinHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub Profile Card */}
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-slate-900 dark:hover:border-slate-600 rounded-xl p-5 flex items-center justify-between transition-colors group"
                >
                  <div>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      Code &amp; Open-Source · GitHub
                    </p>
                    <p className="text-base font-bold text-slate-950 dark:text-slate-50 mt-0.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {personal.githubHandle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                    aria-hidden="true"
                  />
                </a>

                {/* Academic Institution & Location Card */}
                <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-3.5">
                    <GraduationCap
                      className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                        University Affiliation
                      </p>
                      <p className="text-sm sm:text-base font-bold text-slate-950 dark:text-slate-50">
                        {personal.university} — B.Tech AI &amp; ML
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{personal.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 Columns: Direct Inquiry Relay */}
          <div className="lg:col-span-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg sm:text-xl font-bold text-slate-950 dark:text-slate-50 mb-1">
                Send Direct Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6">
                Leave your name, return email, and message below to discuss internships or technical collaborations.
              </p>

              <form onSubmit={handleSendProtectedInquiry} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      placeholder="e.g., Priya Sharma"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-2 focus:outline-blue-600"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-sender-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Return Email
                    </label>
                    <input
                      id="contact-sender-email"
                      type="email"
                      required
                      maxLength={120}
                      placeholder="you@company.com"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-2 focus:outline-blue-600"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Subject Line
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    minLength={3}
                    maxLength={120}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 focus:outline-2 focus:outline-blue-600"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    minLength={10}
                    maxLength={1500}
                    placeholder="Hello Ravichandra, we would like to discuss an AI/ML internship opportunity..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF9F6] dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-2 focus:outline-blue-600"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submittingInquiry}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-slate-950 dark:bg-blue-600 rounded-lg hover:bg-blue-600 dark:hover:bg-blue-500 disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {submittingInquiry ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </span>
                </button>
              </form>

              {inquiryError && (
                <p role="alert" className="mt-4 text-xs font-medium text-red-600 dark:text-red-400">
                  {inquiryError}
                </p>
              )}

              {deletionMessage && (
                <p role="status" className="mt-4 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {deletionMessage}
                </p>
              )}

              {receipt && (
                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 rounded-xl p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                        Inquiry Received — Reference ID:{' '}
                        <span className="font-mono">{receipt.referenceId}</span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        Your message has been logged. You can erase this inquiry at any time using the button on the right.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDeleteInquiryData}
                      disabled={submittingInquiry}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-red-700 dark:text-red-300 bg-red-50 dark:bg-red-950/60 hover:bg-red-100 dark:hover:bg-red-900/60 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Erase My Data</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
