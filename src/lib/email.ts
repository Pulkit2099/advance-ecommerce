import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: true,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject,
      html,
    });
  } catch (error) {
    console.error("Email send error:", error);
    throw new Error("Failed to send email");
  }
}

export function verificationEmailTemplate(name: string, url: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
        .btn { background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; }
        .footer { margin-top: 30px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <h2>Welcome to EcomStore, ${name}!</h2>
      <p>Please verify your email address by clicking the button below:</p>
      <p><a href="${url}" class="btn">Verify Email</a></p>
      <p>If you did not create an account, please ignore this email.</p>
      <div class="footer">
        <p>© ${new Date().getFullYear()} EcomStore. All rights reserved.</p>
      </div>
    </body>
    </html>
  `;
}

export function passwordResetTemplate(name: string, url: string) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
        .btn { background-color: #000; color: #fff; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; }
        .footer { margin-top: 30px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <h2>Password Reset Request</h2>
      <p>Hi ${name},</p>
      <p>Click the button below to reset your password:</p>
      <p><a href="${url}" class="btn">Reset Password</a></p>
      <p>This link expires in 1 hour.</p>
      <p>If you did not request a password reset, please ignore this email.</p>
      <div class="footer">
        <p>© ${new Date().getFullYear()} EcomStore. All rights reserved.</p>
      </div>
    </body>
    </html>
  `;
}

export function orderConfirmationTemplate(name: string, orderNumber: string, total: number, items: { name: string; quantity: number; price: number }[]) {
  const itemRows = items
    .map(
      (item) =>
        `<tr><td>${item.name}</td><td>${item.quantity}</td><td>$${(item.price / 100).toFixed(2)}</td></tr>`,
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f2f2f2; }
        .total { font-size: 18px; font-weight: bold; margin-top: 20px; }
      </style>
    </head>
    <body>
      <h2>Order Confirmation</h2>
      <p>Hi ${name},</p>
      <p>Your order <strong>${orderNumber}</strong> has been confirmed.</p>
      <table>
        <thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
        <tbody>${itemRows}</tbody>
      </table>
      <p class="total">Total: $${(total / 100).toFixed(2)}</p>
      <p>We'll send you a shipping update when your order is on its way.</p>
    </body>
    </html>
  `;
}
