import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `Portfolio Contact: ${subject || `Message from ${name}`}`,
      replyTo: email,
      html: `
        <div style="font-family: 'K2D', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f5f4f2; border-radius: 12px;">
          <div style="background: #F24E1E; border-radius: 8px; padding: 24px; margin-bottom: 24px;">
            <h2 style="color: white; margin: 0; font-size: 20px; font-weight: 700;">📬 New Portfolio Message</h2>
          </div>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #85858b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; width: 80px;">Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #121214; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #85858b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #121214; font-size: 14px;">${email}</td>
            </tr>
            ${subject ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #85858b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em;">Subject</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #e5e5e5; color: #121214; font-size: 14px;">${subject}</td>
            </tr>` : ''}
          </table>
          <div style="margin-top: 24px; padding: 20px; background: white; border-radius: 8px; border-left: 3px solid #F24E1E;">
            <p style="color: #85858b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin: 0 0 10px;">Message</p>
            <p style="color: #121214; font-size: 14px; line-height: 1.6; margin: 0;">${message.replace(/\n/g, '<br>')}</p>
          </div>
          <p style="margin-top: 24px; color: #85858b; font-size: 12px; text-align: center;">Sent via gsaravanakumar.design · Portfolio Contact Form</p>
        </div>
      `,
    });

    return NextResponse.json({ message: 'Email sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Contact email error:', error);
    return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
  }
}
