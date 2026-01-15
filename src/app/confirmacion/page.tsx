"use client";

import { useRouter } from "next/navigation";
import styles from "./Confirmacion.module.css";
import { useBookingStore } from "@/store/booking.store";

export default function ConfirmacionPage() {
  const router = useRouter();
  const booking = useBookingStore();

  const { type, date, time, clientName, clientEmail } = booking;

  if (!type || !date || !time || !clientName || !clientEmail) {
    router.push("/");
    return null;
  }

  const handlePay = () => {
    router.push("/pago");
  };

  return (
    <main className={styles.container}>
      <h1>Confirma tu asesoría</h1>

      <div className={styles.card}>
        <Item label="Tipo de asesoría" value={type} />
        <Item label="Fecha" value={date.toLocaleDateString("es-CO")} />
        <Item label="Hora" value={time} />
        <Item label="Nombre" value={clientName} />
        <Item label="Correo" value={clientEmail} />
      </div>

      <button className={styles.button} onClick={handlePay}>
        Pagar y confirmar
      </button>
    </main>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div className={styles.item}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
