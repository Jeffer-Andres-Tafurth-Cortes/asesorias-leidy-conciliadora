"use client";

import { useSearchParams } from "next/navigation";
import { useBookingStore } from "@/store/booking.store";

export default function Exito() {
  const params = useSearchParams();
  const status = params.get("status");

  const reset = useBookingStore((state) => state.reset);

  if (status === "APPROVED") {
    reset();
    return (
      <main style={{ padding: 24 }}>
        <h1>✅ Pago confirmado</h1>
        <p>Tu asesoría fue agendada correctamente.</p>
      </main>
    );
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>❌ Pago no completado</h1>
      <p>No se pudo procesar el pago.</p>
    </main>
  );
}
