"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./Datos.module.css";
import { useBookingStore } from "@/store/booking.store";

export default function Datos() {
  const router = useRouter();
  const { date, time, setClientData } = useBookingStore();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  if (!date || !time) {
    router.push("/calendario");
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("El nombre es obligatorio");
      return;
    }

    if (!email.includes("@")) {
      setError("El email no es válido");
      return;
    }

    setClientData(name, email);
    router.push("/confirmacion");
  };

  return (
    <main className={styles.container}>
      <h1>Datos del cliente</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label className={styles.label}>
          Nombre Completo{" "}
          <input
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Juan Perez"
          />
        </label>
        <label>
          Correo electronico{" "}
          <input
            className={styles.input}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Ej: correo@gmail.com"
          />
        </label>

        {error && <p className={styles.error}>{error}</p>}

        <button type="submit" className={styles.button}>
          Continuar
        </button>
      </form>
    </main>
  );
}
