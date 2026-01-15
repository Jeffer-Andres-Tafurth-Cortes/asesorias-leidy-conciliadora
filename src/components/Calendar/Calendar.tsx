"use client";

import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isWeekend,
  isSameDay,
} from "date-fns";
import { es } from "date-fns/locale";
import styles from "./Calendar.module.css";
import { useState } from "react";

interface Props {
  selectedDate?: Date;
  onSelect: (date: Date) => void;
}

const weekDays = [
  { key: "mon", label: "L" },
  { key: "tue", label: "M" },
  { key: "wed", label: "M" },
  { key: "thu", label: "J" },
  { key: "fri", label: "V" },
  { key: "sat", label: "S" },
  { key: "sun", label: "D" },
];

export default function Calendar({ selectedDate, onSelect }: Props) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  return (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}>
          ‹
        </button>

        <h2>{format(currentMonth, "MMMM yyyy", { locale: es })}</h2>

        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}>
          ›
        </button>
      </div>

      <div className={styles.grid}>
        {weekDays.map((day) => (
          <span key={day.key} className={styles.dayLabel}>
            {day.label}
          </span>
        ))}

        {days.map((day) => {
          const disabled = isWeekend(day);
          const selected = selectedDate && isSameDay(day, selectedDate);

          return (
            <button
              key={day.toISOString()}
              disabled={disabled}
              className={`${styles.day} ${selected ? styles.selected : ""}`}
              onClick={() => onSelect(day)}
            >
              {format(day, "d")}
            </button>
          );
        })}
      </div>
    </div>
  );
}
