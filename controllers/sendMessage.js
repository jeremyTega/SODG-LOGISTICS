require("dotenv").config();
// POST /api/contact
const sendContactEmail = async (req, res) => {
  const { fullName, email, phone, company, inquiryType, subject, message } = req.body;

  // Basic validation
  if (!fullName || !email || !inquiryType || !subject || !message) {
    return res.status(400).json({ success: false, error: 'Please fill in all required fields.' });
  }

  try {
    const brevoRes = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': process.env.BREVO_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'SODG Logistics', email: 'noreply@firstinternationalfinancialservices.org' },
        to: [{ email: 'sodglogistics@gmail.com' }],
        replyTo: { email, name: fullName },
        subject: `[SODG Contact] ${inquiryType}: ${subject}`,
        htmlContent: `
          <h3>New Contact Form Submission</h3>
          <p><b>Name:</b> ${fullName}</p>
          <p><b>Email:</b> ${email}</p>
          <p><b>Phone:</b> ${phone || 'Not provided'}</p>
          <p><b>Company:</b> ${company || 'Not provided'}</p>
          <p><b>Inquiry Type:</b> ${inquiryType}</p>
          <p><b>Subject:</b> ${subject}</p>
          <p><b>Message:</b> ${message}</p>
        `
      })
    });

    if (!brevoRes.ok) {
      const errorData = await brevoRes.json();
      console.error('Brevo error:', errorData);
      return res.status(500).json({ success: false, error: 'Failed to send email. Please try again.' });
    }

    res.json({ success: true, message: 'Your message has been sent!' });

  } catch (err) {
    console.error('Server error:', err);
    res.status(500).json({ success: false, error: 'Server error. Please try again later.' });
  }
};

module.exports = sendContactEmail;