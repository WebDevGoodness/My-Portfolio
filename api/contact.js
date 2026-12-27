// Vercel serverless function: POST /api/contact
const nodemailer = require('nodemailer');

const EMAIL = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;
const clean = (value) => (typeof value === 'string' ? value.trim() : '');

module.exports = async (req, res) => {
    if (req.method !== 'POST') {
        res.setHeader('Allow', 'POST');
        return res.status(405).json({ error: 'Method not allowed' });
    }
    // Requiring JSON stops plain cross-site HTML form posts
    if (!String(req.headers['content-type']).startsWith('application/json')) {
        return res.status(415).json({ error: 'Send JSON' });
    }

    let body;
    try {
        body = req.body || {};
    } catch {
        return res.status(400).json({ error: 'Invalid JSON' });
    }

        // Honeypot: people never see this field, many bots fill it
        if (body.website) return res.status(200).json({ ok: true });

        const name = clean(body.name).replace(/[\r\n]+/g, ' ');
        const email = clean(body.email);
        const message = clean(body.message);

        if (!name || name.length > 80 || email.length > 254 || !EMAIL.test(email) ||
            message.length < 10 || message.length > 3000) {
            return res.status(400).json({ error: 'Check your name, email and message (10 to 3000 characters).' });
        }

    const { GMAIL_USER, GMAIL_APP_PASSWORD } = process.env;
        try {
            const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD },
            });
            await transporter.sendMail({
            from: GMAIL_USER,
            to: GMAIL_USER,
            replyTo: email,
            subject: `Portfolio message from ${name}`,
            text: `${message}\n\nFrom: ${name} <${email}>`, // text only, no HTML injection
            });
            return res.status(200).json({ ok: true });
        } catch (error) {
            console.error('Mail failed:', error.message);
            return res.status(500).json({ error: 'Could not send. Please email me directly.' });
        }
};