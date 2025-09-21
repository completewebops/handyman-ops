export async function sendEmail(to: string, subject: string, text: string) {
  // Stub. Wire to Resend, SES, or SMTP.
  console.log('Email:', { to, subject, text })
}
