"use client";

import { useRouter } from "next/navigation";
import styles from "./Horarios.module.css";
import { useBookingStore } from "@/store/booking.store";

const MOCK_TIMES = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "14:00",
  "14:30",
  "15:00",
];

export default function Horarios() {
  const router = useRouter();
  const date = useBookingStore((state) => state.date);
  const time = useBookingStore((state) => state.time);
  const setTime = useBookingStore((state) => state.setTime);

  if (!date) {
    router.push("/horarios");
    return null;
  }

  const handleSelect = (slot: string) => {
    setTime(slot);
    router.push("/datos");
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Selecciona un horario</h1>
      <p className={styles.subtitle}>
        Fecha seleccionada: <strong>{date.toLocaleDateString("es-CO")}</strong>
      </p>
      <div className={styles.grid}>
        {MOCK_TIMES.map((slot) => (
          <button
            key={slot}
            className={`${styles.slot} ${time === slot ? styles.selected : ""}`}
            onClick={() => handleSelect(slot)}
          >
            {slot}
          </button>
        ))}
      </div>
    </main>
  );
}
