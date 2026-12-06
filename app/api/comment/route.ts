import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  try {
    const { comment, x, y } = await req.json();

    if (!comment) {
      return NextResponse.json({ error: 'Comment is required' }, { status: 400 });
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
      subject: `Portfolio: New Figma Comment 💬`,
      html: `
        <div style="font-family: 'K2D', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #f5f4f2; border-radius: 12px;">
          <div style="background: #F24E1E; border-radius: 8px; padding: 24px; margin-bottom: 24px;">
            <h2 style="color: white; margin: 0; font-size: 20px; font-weight: 700;">💬 New Portfolio Comment</h2>
          </div>
          <div style="background: white; border-radius: 8px; padding: 20px; border-left: 3px solid #F24E1E;">
            <p style="color: #121214; font-size: 16px; line-height: 1.6; margin: 0;">${comment}</p>
          </div>
          ${(x !== undefined && y !== undefined) ? `
          <div style="margin-top: 16px; padding: 12px 16px; background: white; border-radius: 8px; display: flex; align-items: center; gap: 8px;">
            <span style="color: #85858b; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em;">Position</span>
            <span style="color: #121214; font-size: 12px; font-family: monospace; margin-left: 8px;">x: ${Math.round(x)}, y: ${Math.round(y)}</span>
          </div>` : ''}
          <p style="margin-top: 24px; color: #85858b; font-size: 12px; text-align: center;">Sent via gsaravanakumar.design · Figma Dock</p>
        </div>
      `,
    });

    return NextResponse.json({ message: 'Comment sent successfully' }, { status: 200 });
  } catch (error) {
    console.error('Comment email error:', error);
    return NextResponse.json({ error: 'Failed to send comment' }, { status: 500 });
  }
}
