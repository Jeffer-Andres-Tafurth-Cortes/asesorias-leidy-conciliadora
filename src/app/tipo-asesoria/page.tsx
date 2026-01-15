"use client";

import { useRouter } from "next/navigation";
import styles from "./tipoAsesoria.module.css";
import { useBookingStore } from "@/store/booking.store";

export default function TipoAsesoria() {
  const router = useRouter();
  const setType = useBookingStore((state) => state.setType);

  const handleSelect = (type: "virtual" | "presencial") => {
    setType(type);
    router.push("/calendario");
  };

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>¿QUÉ TIPO DE ASESORÍA NECESITAS?</h1>
      <p className={styles.subtitle}>
        Selecciona cómo deseas recibir la asesoría
      </p>

      <div className={styles.options}>
        <button className={styles.card} onClick={() => handleSelect("virtual")}>
          <h2>Virtual</h2>
          <p>Recibe la asesoría a través de una videollamada.</p>
        </button>

        <button
          className={styles.card}
          onClick={() => handleSelect("presencial")}
        >
          <h2>Presencial</h2>
          <p>Asiste a una oficina para recibir la asesoría en persona.</p>
        </button>
      </div>
    </main>
  );
}
