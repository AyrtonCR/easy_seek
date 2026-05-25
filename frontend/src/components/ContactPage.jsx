import React, { useState } from 'react';

function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID;
  const FORMSPREE_URL = `https://formspree.io/f/${FORMSPREE_ID}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formData = new FormData(e.target);
    
    try {
      const response = await fetch(FORMSPREE_URL, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitted(true);
        e.target.reset();
      } else {
        const data = await response.json();
        if (data.errors) {
          setError(data.errors.map(err => err.message).join(', '));
        } else {
          setError('Server rejected the message submission. Please try again.');
        }
      }
    } catch (err) {
      setError('Network exception encountered. Please verify your connection connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 max-w-xl mx-auto w-full flex flex-col justify-center">
      <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="space-y-1">
          <h3 className="text-2xl font-black tracking-tight text-gray-900">Get in Touch</h3>
          <p className="text-sm font-semibold text-purple-700">Have an issue or found a new local tree? Drop a message.</p>
        </div>

        {error && (
          <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs font-bold text-rose-800 animate-fade-in" role="alert">
            ⚠️ Error: {error}
          </div>
        )}

        {submitted ? (
          <div className="p-6 bg-purple-50 border border-purple-100 rounded-2xl text-center space-y-2 animate-fade-in" role="status">
            <span className="text-2xl" aria-hidden="true">✉️</span>
            <h4 className="text-base font-bold text-purple-950">Message Logged Successfully</h4>
            <p className="text-xs text-purple-700 font-medium">Thank you! Your submission has been transmitted securely via Formspree.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                Your Name
              </label>
              <input 
                id="name" 
                name="name"
                required 
                type="text" 
                placeholder="e.g. Jane Doe"
                disabled={isSubmitting}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                Email Address
              </label>
              <input 
                id="email" 
                name="email"
                required 
                type="email" 
                placeholder="jane@example.com"
                disabled={isSubmitting}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all disabled:opacity-50"
              />
            </div>

            <div>
              <label htmlFor="msg" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-1">
                Message Detail
              </label>
              <textarea 
                id="msg" 
                name="message"
                required 
                rows="4" 
                placeholder="Specify coordinates or location issues..."
                disabled={isSubmitting}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all resize-none disabled:opacity-50"
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-purple-700 hover:bg-purple-800 disabled:bg-purple-400 text-white rounded-xl text-sm font-bold shadow-md hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-purple-600 focus:ring-offset-2 flex justify-center items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                  Processing...
                </>
              ) : (
                'Submit Diagnostic Ticket'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default ContactPage;