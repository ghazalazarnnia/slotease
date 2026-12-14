"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { auth } from "@/lib/firebase";
import { getTakenSlots, saveBooking } from "@/lib/bookings";
import DatePicker from "@/app/components/DatePicker";
import TimeSlotGrid from "@/app/components/TimeSlotGrid";
import BookingSummary from "@/app/components/BookingSummary";

export default function BookingForm() {
  const { serviceId } = useParams();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [takenSlots, setTakenSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const serviceName = serviceId
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  useEffect(() => {
    if (!date) return;
    let ignore = false;

    async function load() {
      try {
        const slots = await getTakenSlots(serviceId, date);
        if (!ignore) setTakenSlots(slots);
      } catch (error) {
        if (!ignore) {
          setMessage({ type: "error", text: "Could not load available times. Try again." });
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [date, serviceId]);

  function handleDateChange(newDate) {
    setDate(newDate);
    setTime("");
    setTakenSlots([]);
    setMessage(null);
  }

  async function handleConfirm() {
    const userId = auth.currentUser?.uid;
    if (!userId) {
      setMessage({ type: "error", text: "Log in to book an appointment." });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      await saveBooking({ userId, serviceId, date, time });
      setTakenSlots((prev) => [...prev, time]);
      setMessage({
        type: "success",
        text: `Booked ${serviceName} on ${date} at ${time}.`,
      });
      setTime("");
    } catch (error) {
      setMessage({
        type: "error",
        text: "That time could not be booked. Pick another time and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6 px-6 py-8">
      <h1 className="text-2xl font-bold">Book {serviceName}</h1>

      {message && (
        <div
          role="status"
          className={`rounded-lg px-4 py-3 text-sm font-medium ${
            message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}

      <DatePicker value={date} onChange={handleDateChange} />

      {date && (
        <TimeSlotGrid
          takenSlots={takenSlots}
          selected={time}
          onSelect={setTime}
        />
      )}

      <BookingSummary
        serviceName={serviceName}
        date={date}
        time={time}
        onConfirm={handleConfirm}
        loading={loading}
        disabled={!date || !time}
      />
    </div>
  );
}
