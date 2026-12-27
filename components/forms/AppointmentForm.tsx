"use client";

import { FormEvent, useState } from "react";
import { COLLECTIONS } from "@/data/collections";
import { buildAppointmentEnquiryLink } from "@/lib/whatsapp";

export function AppointmentForm() {
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("11:30 AM");
  const [category, setCategory] = useState(COLLECTIONS[0]?.name || "Gold Jewellery");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError("Please enter your name.");
      return;
    }
    const cleanPhone = mobileNumber.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!preferredDate) {
      setError("Please select a preferred date.");
      return;
    }

    const link = buildAppointmentEnquiryLink({
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      preferredDate,
      preferredTime,
      category,
      additionalMessage,
    });

    setOpenedWhatsApp(true);
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="showroom-glass space-y-5 rounded-sm p-6 sm:p-8"
      noValidate
    >
      <div>
        <h3 className="font-editorial text-2xl text-ivory">
          Schedule a Private Showroom Visit
        </h3>
        <p className="mt-1 text-sm text-secondary">
          Prepare your appointment request below. Submitting opens WhatsApp with
          your pre-filled details.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-red-400/40 bg-red-950/30 px-4 py-3 text-sm text-red-200"
        >
          {error}
        </div>
      )}

      {openedWhatsApp && (
        <div
          role="status"
          className="rounded-sm border border-gold-antique/40 bg-gold-antique/10 px-4 py-3 text-sm text-ivory"
        >
          WhatsApp has been opened with your pre-filled appointment draft.{" "}
          <span className="text-gold-champagne">
            Please press Send inside WhatsApp to complete your request.
          </span>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appt-name"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Full Name *
          </label>
          <input
            id="appt-name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your name"
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="appt-mobile"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Mobile Number *
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98765 43210"
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory placeholder:text-muted focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="appt-date"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Preferred Date *
          </label>
          <input
            id="appt-date"
            type="date"
            required
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="appt-time"
            className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
          >
            Preferred Time
          </label>
          <select
            id="appt-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
          >
            <option>11:30 AM</option>
            <option>1:00 PM</option>
            <option>3:30 PM</option>
            <option>5:30 PM</option>
            <option>7:00 PM</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="appt-category"
          className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
        >
          Jewellery Category
        </label>
        <select
          id="appt-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-11 w-full rounded-sm border border-white/15 bg-obsidian px-3.5 text-sm text-ivory focus:border-gold-champagne focus:outline-none"
        >
          {COLLECTIONS.map((col) => (
            <option key={col.id} value={col.name}>
              {col.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="appt-notes"
          className="mb-1.5 block text-xs tracking-[0.18em] text-secondary uppercase"
        >
          Additional Notes (Optional)
        </label>
        <textarea
          id="appt-notes"
          rows={3}
          value={additionalMessage}
          onChange={(e) => setAdditionalMessage(e.target.value)}
          placeholder="Specific pieces, occasion, or customisation preferences"
          className="w-full rounded-sm border border-white/15 bg-obsidian p-3.5 text-sm text-ivory placeholder:text-muted focus:border-gold-champagne focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center bg-gold-antique px-6 text-xs font-medium tracking-[0.22em] text-obsidian uppercase transition hover:bg-gold-champagne"
      >
        Continue to WhatsApp Appointment
      </button>
    </form>
  );
}
