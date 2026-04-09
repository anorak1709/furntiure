import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-20">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-[0.3em] text-muted mb-3">Get in touch</p>
          <h1 className="font-display text-4xl lg:text-5xl font-light text-charcoal mb-4">Contact Us</h1>
          <p className="text-muted">We'd love to hear from you. Whether you have a question about our products, need styling advice, or just want to say hello.</p>
        </div>

        {submitted ? (
          <div className="text-center py-16 bg-cream rounded-lg">
            <div className="w-12 h-12 bg-taupe/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-taupe" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <h2 className="font-display text-2xl text-charcoal mb-2">Message Sent</h2>
            <p className="text-sm text-muted mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="text-sm text-taupe hover:text-taupe-dark transition-colors cursor-pointer bg-transparent border-none underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted mb-2">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-muted mb-2">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  required
                  className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-2">Message</label>
              <textarea
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                required
                rows={6}
                className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent resize-none"
                placeholder="How can we help?"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto bg-charcoal text-white px-10 py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-taupe transition-colors cursor-pointer border-none"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
