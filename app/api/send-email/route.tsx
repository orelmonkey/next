import WelcomeTemplate from '@/emails/WelcomeTemplate';
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_AP_KEY);

export async function POST() {
  await resend.emails.send({
    from: 'nextapp.example.com',
    to: 'orelshalom1@gmail.com',
    subject: '...',
    react: <WelcomeTemplate name="Orel" />
  });

  return NextResponse.json({})
}
