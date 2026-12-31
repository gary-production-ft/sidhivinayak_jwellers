"use client";

import { FormEvent, useMemo, useState } from "react";
import { COLLECTIONS } from "@/data/collections";
import { SHOWROOM_INFO } from "@/data/showroom";
import { getTodayIST } from "@/lib/pricing";
import { buildAppointmentEnquiryLink } from "@/lib/whatsapp";
import { TRANSLATIONS } from "@/lib/i18n";
import { useLanguage } from "@/components/i18n/LanguageContext";

function buildShowroomSlots(): string[] {
  // Built from SHOWROOM_INFO.businessHours (9:30 AM – 8:30 PM)
  const hoursText = SHOWROOM_INFO.businessHours[0]?.hours || "9:30 AM – 8:30 PM";
  if (hoursText.includes("9:30 AM") && hoursText.includes("8:30 PM")) {
    return [
      "10:00 AM",
      "11:30 AM",
      "1:00 PM",
      "3:00 PM",
      "4:30 PM",
      "6:00 PM",
      "7:30 PM",
    ];
  }
  return ["11:00 AM", "1:00 PM", "3:30 PM", "5:30 PM"];
}

export function AppointmentForm() {
  const { locale } = useLanguage();
  const t = TRANSLATIONS[locale].form;
  const [todayIST] = useState(() =>
    typeof window !== "undefined" ? getTodayIST() : ""
  );
  const timeSlots = useMemo(() => buildShowroomSlots(), []);

  const [visitType, setVisitType] = useState<"Store Visit" | "Video Call">("Store Visit");
  const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState(timeSlots[0]);
  const [category, setCategory] = useState(COLLECTIONS[0]?.name || "Gold Jewellery");
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError(t.errName);
      return;
    }

    const stripped = mobileNumber.replace(/[\s-]/g, "");
    if (!/^(?:\+91|91|0)?[6-9]\d{9}$/.test(stripped)) {
      setError(t.errMobile);
      return;
    }

    if (!preferredDate || preferredDate < todayIST) {
      setError(t.errDate);
      return;
    }

    const link = buildAppointmentEnquiryLink({
      customerName: customerName.trim(),
      mobileNumber: mobileNumber.trim(),
      visitType,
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
        <h3 className="font-editorial text-2xl text-ivory">{t.title}</h3>
        <p className="mt-1 text-sm text-secondary">{t.subtitle}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {(["Store Visit", "Video Call"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setVisitType(type)}
            className={`h-11 rounded-sm border text-xs tracking-[0.18em] uppercase transition ${
              visitType === type
                ? "border-gold-champagne bg-gold-antique/15 text-gold-champagne"
                : "border-white/15 text-secondary hover:text-ivory"
            }`}
          >
            {type}
          </button>
        ))}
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
          WhatsApp has been opened with your pre-filled {visitType.toLowerCase()}{" "}
          request.{" "}
          <span className="text-gold-champagne">
            Please press Send inside WhatsApp. The store will confirm your slot.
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
            Indian Mobile Number *
          </label>
          <input
            id="appt-mobile"
            type="tel"
            required
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="98765 43210"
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
            min={todayIST}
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
            {timeSlots.map((slot) => (
              <option key={slot}>{slot}</option>
            ))}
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
        {t.submit} ({visitType})
      </button>
    </form>
  );
}
