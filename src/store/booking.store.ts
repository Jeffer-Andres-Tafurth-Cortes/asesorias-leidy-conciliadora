import { create } from "zustand";

export type AdvisoryType = "virtual" | "presencial";

interface BookingState {
  // flujo
  type: AdvisoryType | null;
  date: Date | null;
  time: string | null;

  // cliente
  clientName: string | null;
  clientEmail: string | null;

  // setters
  setType: (type: AdvisoryType) => void;
  setDate: (date: Date) => void;
  setTime: (time: string) => void;
  setClientData: (name: string, email: string) => void;

  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  type: null,
  date: null,
  time: null,
  clientName: null,
  clientEmail: null,

  setType: (type) => set({ type }),
  setDate: (date) => set({ date }),
  setTime: (time) => set({ time }),
  setClientData: (name, email) => set({ clientName: name, clientEmail: email }),

  reset: () =>
    set({
      type: null,
      date: null,
      time: null,
      clientName: null,
      clientEmail: null,
    }),
}));
