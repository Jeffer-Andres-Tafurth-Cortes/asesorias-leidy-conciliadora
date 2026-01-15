import Link from "next/link";
import styles from "./welcome.module.css";

export default function Home() {
  return (
    <main className={styles.container}>
      <h1>Agenda tu asesoria</h1>
      <p>Selecciona el tipo de asesoria y elige tu horario disponible</p>

      <Link href="/tipo-asesoria" className={styles.button}>
        Comenzar
      </Link>
    </main>
  );
}
