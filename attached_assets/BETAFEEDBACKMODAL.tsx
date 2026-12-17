import React, { useState } from 'react';
import { getSupabaseBrowserClient } from '../src/lib/supabaseClient';

export const BetaFeedbackModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [feedbackType, setFeedbackType] = useState('Bug Report');
  const [message, setMessage] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError('Feedback is unavailable right now. Please try again later.');
      return;
    }

    setLoading(true);
    setError('');

    const { error: submitError } = await supabase
      .from('beta_feedback')
      .insert([
        {
          feedback_type: feedbackType,
          message: message.trim(),
          contact_info: contactInfo.trim() || null,
        },
      ]);

    setLoading(false);

    if (submitError) {
      console.error('Feedback error:', submitError);
      setError('Failed to send feedback. Please try again.');
    } else {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setIsOpen(false);
        setMessage('');
        setContactInfo('');
      }, 2000);
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-cyan-400/50 bg-black/80 px-4 py-2.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase shadow-lg shadow-cyan-500/20 backdrop-blur-md transition-all hover:scale-105 hover:border-cyan-300 hover:shadow-cyan-400/40"
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300"></span>
        </span>
        Beta Feedback
      </button>

      {/* Modal Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-xl border border-cyan-500/40 bg-slate-950 p-6 text-white shadow-2xl shadow-cyan-500/10">
            {/* Header */}
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold tracking-wider text-cyan-300 uppercase">
                Submit Beta Feedback
              </h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 transition-colors hover:text-white"
              >
                ✕
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center text-emerald-400 font-semibold tracking-wide">
                ✓ Feedback submitted! Thanks for helping build UBA.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Category Dropdown */}
                <div>
                  <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-300 uppercase">
                    Feedback Category
                  </label>
                  <select
                    value={feedbackType}
                    onChange={(e) => setFeedbackType(e.target.value)}
                    className="w-full rounded-lg border border-cyan-500/30 bg-black/60 p-2.5 text-sm text-cyan-100 focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="Bug Report">🐛 Bug Report</option>
                    <option value="Feature Idea">💡 Feature Request</option>
                    <option value="Visual/UX Vibe">🎨 Visual / Vibe Feedback</option>
                    <option value="Other">💬 General Note</option>
                  </select>
                </div>

                {/* Message Input */}
                <div>
                  <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-300 uppercase">
                    Your Input
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe what you noticed or what we should add next..."
                    className="w-full rounded-lg border border-cyan-500/30 bg-black/60 p-2.5 text-sm text-cyan-100 placeholder-gray-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {/* Optional Contact */}
                <div>
                  <label className="mb-1 block text-xs font-semibold tracking-wider text-gray-300 uppercase">
                    Contact Handle / Email <span className="text-gray-500">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="@handle or email for follow-up"
                    className="w-full rounded-lg border border-cyan-500/30 bg-black/60 p-2.5 text-sm text-cyan-100 placeholder-gray-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {error && <p className="text-xs text-rose-400">{error}</p>}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full rounded-lg border border-cyan-400 bg-cyan-500/20 py-2.5 text-sm font-bold tracking-wider text-cyan-300 uppercase transition-all hover:bg-cyan-500 hover:text-black disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Send Feedback'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
};