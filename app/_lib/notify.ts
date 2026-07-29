import nodemailer from "nodemailer";

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, NOTIFY_EMAIL } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !NOTIFY_EMAIL) return null;
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT) || 587,
    secure: Number(SMTP_PORT) === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
}

export async function notifyLogin(userId: string, email: string) {
  const transporter = getTransporter();
  if (!transporter) return;

  const now = new Date().toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo" });

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to: process.env.NOTIFY_EMAIL,
    subject: "🔐 Novo login - Finance IA",
    html: `<div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px">
      <h2 style="color:#5a2d8a">Novo login detectado</h2>
      <p style="color:#666">Um usuário acessou o Finance IA.</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0">
        <tr><td style="padding:8px;border:1px solid #eee;color:#888">Usuário</td>
            <td style="padding:8px;border:1px solid #eee;font-weight:600">${email}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;color:#888">ID</td>
            <td style="padding:8px;border:1px solid #eee;font-size:12px">${userId}</td></tr>
        <tr><td style="padding:8px;border:1px solid #eee;color:#888">Data/hora</td>
            <td style="padding:8px;border:1px solid #eee">${now}</td></tr>
      </table>
      <p style="font-size:12px;color:#aaa">Finance IA - Gestão financeira</p>
    </div>`,
  });
}
