"use client";

import { useRouter } from "next/navigation";
import Calendar from "@/components/Calendar/Calendar";
import { useBookingStore } from "@/store/booking.store";
import styles from "./Calendario.module.css";

export default function CalendarioPage() {
  const router = useRouter();
  const date = useBookingStore((state) => state.date);
  const setDate = useBookingStore((state) => state.setDate);

  const handleSelect = (date: Date) => {
    setDate(date);
    router.push("/horarios");
  };

  return (
    <main className={styles.container}>
      <h1>Selecciona una fecha</h1>
      <Calendar selectedDate={date} onSelect={handleSelect} />
    </main>
  );
}
