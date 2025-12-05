import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASSWORD,
  },
});

export async function sendEmail(to: string, subject: string, html: string) {
  try {
    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM,
      to,
      subject,
      html,
    });
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email error:', error);
    return { success: false, error };
  }
}

export function generateInterviewEmail(studentName: string, parentName: string, interviewDate: Date) {
  const formattedDate = new Date(interviewDate).toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: #0ea5e9; color: white; padding: 20px; text-align: center; }
          .content { padding: 20px; background: #f9fafb; }
          .button { display: inline-block; padding: 10px 20px; background: #0ea5e9; color: white; text-decoration: none; border-radius: 5px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>St. Felix School</h1>
          </div>
          <div class="content">
            <h2>Admission Interview Scheduled</h2>
            <p>Dear ${parentName},</p>
            <p>We are pleased to inform you that your child <strong>${studentName}</strong> has been selected for an interview.</p>
            <p><strong>Interview Date & Time:</strong> ${formattedDate}</p>
            <p>Please arrive 15 minutes early and bring all necessary documents.</p>
            <p>We look forward to meeting you and your child.</p>
            <p>Best regards,<br>St. Felix School Administration</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

