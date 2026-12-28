import { useState } from 'react';

const field = 'w-full rounded-lg bg-gray-700 border border-gray-600 px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-teal-400';

const ContactForm = () => {
    const [status, setStatus] = useState('');
    const [sending, setSending] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setSending(true);
        setStatus('');
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || 'Could not send. Please email me directly.');
            form.reset();
            setStatus('Message sent. Thank you!');
        } catch (error) {
            setStatus(error.message);
        } finally {
            setSending(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl p-7 border border-gray-700 space-y-4 text-left">
            <h3 className="text-2xl font-bold text-gray-100">Send a message</h3>
            <input name="name" aria-label="Your name" placeholder="Your name" required maxLength={80} className={field} />
            <input name="email" type="email" aria-label="Your email" placeholder="Your email" required maxLength={254} className={field} />
            <textarea name="message" aria-label="Message" placeholder="Message" required minLength={10} maxLength={3000} rows={5} className={field} />
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <button disabled={sending} className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold disabled:opacity-50">
                {sending ? 'Sending…' : 'Send message'}
            </button>
            <p role="status" className="text-gray-300">{status}</p>
        </form>
    );
};

export default ContactForm;
