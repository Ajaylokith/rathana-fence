const { Resend } = require('resend');

// Initialise Resend with the API key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_ADDRESS = process.env.EMAIL_FROM
  ? `${process.env.EMAIL_FROM_NAME || 'Rathna Fence'} <${process.env.EMAIL_FROM}>`
  : 'Rathna Fence <onboarding@resend.dev>';

/**
 * Generic low-level send helper.
 * @param {{ to, subject, html, text? }} options
 */
const sendEmail = async (options) => {
  try {
    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text,
    });

    if (error) {
      console.error('Resend API error:', error);
      throw new Error(error.message);
    }

    console.log(`Email sent to ${options.to} | id: ${data.id}`);
    return data;
  } catch (err) {
    console.error('sendEmail failed:', err.message);
    throw err;
  }
};

// ─── HTML template helpers ────────────────────────────────────────────────────

const baseStyles = `
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  max-width: 600px;
  margin: 0 auto;
  background: #ffffff;
`;

const headerHtml = (title) => `
  <div style="background: linear-gradient(135deg, #064e3b 0%, #065f46 100%);
              padding: 32px 40px; border-radius: 12px 12px 0 0; text-align: center;">
    <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700;
               letter-spacing: -0.5px;">
      🌿 Rathna Fence
    </h1>
    <p style="color: #a7f3d0; margin: 8px 0 0; font-size: 14px;">${title}</p>
  </div>
`;

const footerHtml = () => `
  <div style="background: #f9fafb; padding: 20px 40px;
              border-radius: 0 0 12px 12px; border-top: 1px solid #e5e7eb;
              text-align: center;">
    <p style="color: #6b7280; font-size: 12px; margin: 0;">
      © ${new Date().getFullYear()} Rathna Fence Management System. All rights reserved.
    </p>
  </div>
`;

// ─── Admin notification email ─────────────────────────────────────────────────

const buildAdminEnquiryHtml = ({ enquiry, customer }) => `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:20px;background:#f3f4f6;">
  <div style="${baseStyles}">
    ${headerHtml('New Customer Enquiry Received')}
    <div style="padding: 32px 40px; border: 1px solid #e5e7eb; border-top: none;">
      <h2 style="color:#111827;font-size:18px;margin:0 0 20px;">New Enquiry: ${enquiry.enquiryId}</h2>

      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr><td colspan="2" style="background:#f0fdf4;padding:10px 14px;
            border-radius:8px 8px 0 0;font-weight:700;color:#064e3b;font-size:13px;">
          CUSTOMER DETAILS
        </td></tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;width:35%;">Name</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">
            ${customer.firstName} ${customer.lastName}
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Email</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">${customer.email}</td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Phone</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">${customer.phone || 'Not provided'}</td>
        </tr>
        <tr>
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Preferred Contact</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;text-transform:capitalize;">
            ${enquiry.preferredContactMethod || 'email'}
          </td>
        </tr>
      </table>

      <table style="width:100%;border-collapse:collapse;margin-bottom:24px;">
        <tr><td colspan="2" style="background:#f0fdf4;padding:10px 14px;
            border-radius:8px 8px 0 0;font-weight:700;color:#064e3b;font-size:13px;">
          ENQUIRY DETAILS
        </td></tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;width:35%;">Property Type</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;text-transform:capitalize;">${enquiry.propertyType}</td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Security Level</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;text-transform:capitalize;">${enquiry.securityRequirement || 'Not specified'}</td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Land Size</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">
            ${enquiry.landSize?.value ? `${enquiry.landSize.value} ${enquiry.landSize.unit}` : 'Not specified'}
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Budget Range</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">
            ${enquiry.budget?.min ? `Rs. ${enquiry.budget.min.toLocaleString()} - Rs. ${enquiry.budget.max?.toLocaleString() || '?'}` : 'Not specified'}
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e5e7eb;">
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Location</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;">
            ${[enquiry.location?.address, enquiry.location?.city, enquiry.location?.state].filter(Boolean).join(', ') || 'Not specified'}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 14px;color:#6b7280;font-size:13px;">Fence Types</td>
          <td style="padding:10px 14px;color:#111827;font-size:13px;font-weight:600;text-transform:capitalize;">
            ${(enquiry.fenceTypes || []).join(', ') || 'Not specified'}
          </td>
        </tr>
      </table>

      ${enquiry.description ? `
      <div style="background:#fafafa;border-left:4px solid #10b981;padding:16px 20px;border-radius:0 8px 8px 0;margin-bottom:24px;">
        <p style="color:#374151;font-size:13px;font-weight:700;margin:0 0 8px;">CUSTOMER NOTES</p>
        <p style="color:#374151;font-size:14px;line-height:1.6;margin:0;">${enquiry.description}</p>
      </div>` : ''}

      <p style="color:#6b7280;font-size:12px;margin:0;">
        Submitted: ${new Date().toLocaleString('en-IN', { dateStyle: 'full', timeStyle: 'short' })}
      </p>
    </div>
    ${footerHtml()}
  </div>
</body>
</html>
`;

// ─── Customer acknowledgement email ──────────────────────────────────────────

const buildCustomerAckHtml = ({ enquiry, customer }) => `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:20px;background:#f3f4f6;">
  <div style="${baseStyles}">
    ${headerHtml('We Received Your Enquiry')}
    <div style="padding: 32px 40px; border: 1px solid #e5e7eb; border-top: none;">
      <p style="color:#111827;font-size:16px;margin:0 0 16px;">
        Hi <strong>${customer.firstName}</strong>,
      </p>
      <p style="color:#374151;font-size:14px;line-height:1.7;margin:0 0 20px;">
        Thank you for contacting <strong>Rathna Fence</strong>. We have successfully received
        your enquiry and our team will review your request and get back to you shortly.
      </p>

      <div style="background:#f0fdf4;border:1px solid #a7f3d0;border-radius:10px;
                  padding:20px 24px;margin-bottom:24px;">
        <p style="color:#064e3b;font-size:13px;font-weight:700;margin:0 0 12px;">ENQUIRY REFERENCE</p>
        <p style="color:#065f46;font-size:22px;font-weight:800;margin:0 0 8px;letter-spacing:1px;">
          ${enquiry.enquiryId}
        </p>
        <p style="color:#6b7280;font-size:12px;margin:0;">
          Please keep this reference number for your records.
        </p>
      </div>

      ${enquiry.description ? `
      <div style="background:#fafafa;border-radius:8px;padding:16px 20px;margin-bottom:24px;">
        <p style="color:#374151;font-size:13px;font-weight:700;margin:0 0 8px;">YOUR ENQUIRY SUMMARY</p>
        <p style="color:#374151;font-size:14px;line-height:1.6;margin:0;">${enquiry.description}</p>
      </div>` : ''}

      <div style="background:#f9fafb;border-radius:8px;padding:16px 20px;margin-bottom:24px;">
        <p style="color:#374151;font-size:13px;font-weight:700;margin:0 0 8px;">WHAT HAPPENS NEXT?</p>
        <ol style="color:#374151;font-size:14px;line-height:1.8;margin:0;padding-left:20px;">
          <li>Our team reviews your requirements</li>
          <li>We prepare a detailed quotation</li>
          <li>We contact you via ${enquiry.preferredContactMethod || 'email'} within 1-2 business days</li>
        </ol>
      </div>

      <p style="color:#374151;font-size:14px;line-height:1.7;margin:0 0 20px;">
        If you need to provide any additional information or have urgent questions,
        please reply to this email or contact us directly.
      </p>

      <p style="color:#374151;font-size:14px;margin:0;">
        Regards,<br>
        <strong>Rathna Fence Customer Support Team</strong>
      </p>
    </div>
    ${footerHtml()}
  </div>
</body>
</html>
`;

// ─── Admin-reply notification email ──────────────────────────────────────────

const buildAdminReplyHtml = ({ enquiry, customer, replyMessage }) => `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:20px;background:#f3f4f6;">
  <div style="${baseStyles}">
    ${headerHtml('Update on Your Enquiry')}
    <div style="padding:32px 40px;border:1px solid #e5e7eb;border-top:none;">
      <p style="color:#111827;font-size:16px;margin:0 0 16px;">Hi <strong>${customer.firstName}</strong>,</p>
      <p style="color:#374151;font-size:14px;line-height:1.7;margin:0 0 20px;">
        Our team has reviewed your enquiry <strong>${enquiry.enquiryId}</strong> and sent you a reply:
      </p>
      <div style="background:#f0fdf4;border-left:4px solid #10b981;padding:16px 20px;
                  border-radius:0 8px 8px 0;margin-bottom:24px;">
        <p style="color:#374151;font-size:14px;line-height:1.6;margin:0;">${replyMessage}</p>
      </div>
      <p style="color:#374151;font-size:14px;margin:0;">
        Regards,<br><strong>Rathna Fence Team</strong>
      </p>
    </div>
    ${footerHtml()}
  </div>
</body>
</html>
`;

/**
 * Send both admin notification + customer acknowledgement after a new enquiry.
 * Email failures are caught and logged — they never throw back to the caller.
 */
const sendEnquiryEmails = async ({ enquiry, customer }) => {
  const adminEmail = process.env.ADMIN_EMAIL;
  const results = { adminSent: false, customerSent: false, errors: [] };

  // ── 1. Admin notification ──────────────────────────────────────────────────
  if (adminEmail) {
    try {
      await sendEmail({
        to: adminEmail,
        subject: `New Customer Enquiry - ${customer.firstName} ${customer.lastName}`,
        html: buildAdminEnquiryHtml({ enquiry, customer }),
      });
      results.adminSent = true;
    } catch (err) {
      results.errors.push(`Admin email failed: ${err.message}`);
      console.error('Admin enquiry email failed:', err.message);
    }
  } else {
    console.warn('ADMIN_EMAIL not set — skipping admin notification');
  }

  // ── 2. Customer acknowledgement ────────────────────────────────────────────
  if (customer.email) {
    try {
      await sendEmail({
        to: customer.email,
        subject: `We Received Your Enquiry - Rathna Fence`,
        html: buildCustomerAckHtml({ enquiry, customer }),
      });
      results.customerSent = true;
    } catch (err) {
      results.errors.push(`Customer email failed: ${err.message}`);
      console.error('Customer ack email failed:', err.message);
    }
  }

  return results;
};

/**
 * Send an email to the customer when admin replies to their enquiry.
 */
const sendAdminReplyEmail = async ({ enquiry, customer, replyMessage }) => {
  if (!customer.email) return;
  try {
    await sendEmail({
      to: customer.email,
      subject: `Update on Your Enquiry ${enquiry.enquiryId} - Rathna Fence`,
      html: buildAdminReplyHtml({ enquiry, customer, replyMessage }),
    });
  } catch (err) {
    console.error('Admin-reply email failed:', err.message);
  }
};

// Keep getEmailTemplate so any existing callers don't break
const getEmailTemplate = (templateName, data) => {
  const templates = {
    welcome: `<h1>Welcome to Rathna Fence</h1><p>Dear ${data.name},</p>
      <p>Your account has been created successfully.</p>`,
    resetPassword: `<h1>Password Reset</h1><p>Dear ${data.name},</p>
      <a href="${data.resetLink}">Reset Password</a><p>Link expires in 1 hour.</p>`,
  };
  return templates[templateName] || '';
};

module.exports = { sendEmail, sendEnquiryEmails, sendAdminReplyEmail, getEmailTemplate };

