const recipient = 'manasydv123@gmail.com';
const unavailable = 'Could not send your message. Try again or use the email link.';
const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

function result(status, message, headers) {
  return Response.json({ message }, { status, headers });
}

export default {
  async fetch(request) {
    if (request.method !== 'POST') {
      return result(405, 'Use POST to submit a message.', { Allow: 'POST' });
    }
    if (request.headers.get('origin') !== new URL(request.url).origin) {
      return result(403, 'Submit your message from the portfolio.');
    }
    const contentType = request.headers.get('content-type')?.split(';')[0];
    if (contentType !== 'application/x-www-form-urlencoded') {
      return result(415, 'Submit your message using the contact form.');
    }

    const body = await request.text();
    if (body.length > 60_000) return result(413, 'Your message is too long.');
    const fields = new URLSearchParams(body);
    const name = fields.get('name')?.trim() ?? '';
    const email = fields.get('email')?.trim() ?? '';
    const subject = fields.get('subject')?.trim() || 'New message';
    const message = fields.get('message')?.trim() ?? '';
    if (fields.get('website')) return result(200, 'Message sent.');
    if (!name || name.length > 100 || email.length > 254 || !emailPattern.test(email) ||
        subject.length > 150 || /[\r\n]/.test(subject) || !message || message.length > 4000) {
      return result(400, 'Enter a name, valid email address, and message within the form limits.');
    }

    const { MAILEROO_API_KEY: key, MAILEROO_FROM: sender } = process.env;
    if (!key || !sender) return result(503, unavailable);

    try {
      const response = await fetch('https://smtp.maileroo.com/api/v2/emails', {
        method: 'POST',
        headers: { 'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: { address: sender, display_name: 'Manas Kumar Portfolio' },
          to: { address: recipient },
          reply_to: { address: email },
          subject: '[Portfolio] ' + subject,
          plain: 'Name: ' + name + '\nEmail: ' + email + '\n\n' + message,
          tracking: false
        }),
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok || !(await response.json()).success) return result(502, unavailable);
      return result(200, 'Message sent. Thanks for reaching out.');
    } catch {
      return result(502, unavailable);
    }
  }
};
