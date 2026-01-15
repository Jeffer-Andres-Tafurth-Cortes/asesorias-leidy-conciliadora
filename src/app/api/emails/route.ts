import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { name, email, type, date, time } = await req.json();

  if (!email || !name) {
    return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
  }

  await resend.emails.send({
    from: "Asesorías <no-reply@tu-dominio.com>",
    to: email,
    subject: "Asesoría confirmada",
    html: `
      <h2>Hola ${name}</h2>
      <p>Tu asesoría ha sido confirmada:</p>
      <ul>
        <li>Tipo: ${type}</li>
        <li>Fecha: ${date}</li>
        <li>Hora: ${time}</li>
      </ul>
      <p>Gracias por confiar en nosotros.</p>
    `,
  });

  return NextResponse.json({ ok: true });
}
