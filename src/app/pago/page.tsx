"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useBookingStore } from "@/store/booking.store";

declare global {
  interface Window {
    WidgetCheckout: any;
  }
}

export default function Pago() {
  const router = useRouter();
  const booking = useBookingStore();

  const { type, date, time, clientName, clientEmail } = booking;

  useEffect(() => {
    if (!type || !date || !time || !clientName || !clientEmail) {
      router.push("/");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.wompi.co/widget.js";
    script.async = true;

    script.onload = () => {
      const reference = `ASESORIA-${Date.now()}`;

      new window.WidgetCheckout({
        currency: "COP",
        amountInCents: 5000000, // $50.000 COP
        reference,
        publicKey: process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY!,
        redirectUrl: `${window.location.origin}/resultado-pago`,
        customerData: {
          email: clientEmail,
          fullName: clientName,
        },
      }).open();
    };

    document.body.appendChild(script);
  }, []);

  return (
    <main style={{ padding: 24 }}>
      <h1>Redirigiendo a pago...</h1>
      <p>Por favor espera un momento.</p>
    </main>
  );
}
