import { NextResponse } from "next/server";

interface BookingPayload {
  type: "virtual" | "presencial";
  date: string;
  time: string;
  name: string;
  email: string;
  reference: string;
}

export async function POST(req: Request) {
  const body = (await req.json()) as BookingPayload;

  if (
    !body.type ||
    !body.date ||
    !body.time ||
    !body.name ||
    !body.email ||
    !body.reference
  ) {
    return NextResponse.json({ error: "Datos incompletos" }, { status: 400 });
  }

  // ⛔ aquí NO guardamos aún (F9)
  console.log("📅 Nueva asesoría:", body);

  return NextResponse.json({
    ok: true,
    message: "Asesoría registrada (mock)",
  });
}
