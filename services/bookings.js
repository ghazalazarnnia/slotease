import {
  doc,
  runTransaction,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../lib/firebase";

/**
 * @param {Object} booking
 * @param {string} booking.userId
 * @param {string} booking.serviceId
 * @param {string} booking.date - YYYY-MM-DD
 * @param {string} booking.time - HH:mm
 */
export async function createBooking({
  userId,
  serviceId,
  date,
  time,
}) {
  if (!userId || !serviceId || !date || !time) {
    throw new Error("All booking fields are required.");
  }

  const bookingId = `${serviceId}_${date}_${time}`;

  const bookingRef = doc(db, "bookings", bookingId);
  const slotRef = doc(db, "takenSlots", bookingId);

  try {
    await runTransaction(db, async (transaction) => {
      // Read both documents before making any writes.
      const bookingSnapshot = await transaction.get(bookingRef);
      const slotSnapshot = await transaction.get(slotRef);

      if (
        bookingSnapshot.exists() &&
        bookingSnapshot.data().status !== "cancelled"
      ) {
        throw new Error("This time slot is already booked.");
      }

      if (slotSnapshot.exists()) {
        throw new Error("This time slot is already reserved.");
      }

      transaction.set(bookingRef, {
        userId,
        serviceId,
        date,
        time,
        status: "booked",
        createdAt: serverTimestamp(),
      });

      transaction.set(slotRef, {
        serviceId,
        date,
        time,
      });
    });

    return {
      success: true,
      bookingId,
    };
  } catch (error) {
    throw new Error(error.message || "Unable to create booking.");
  }
}

/**
 * @param {string} bookingId
 * @param {string} userId
 */
export async function cancelBooking(bookingId, userId) {
  if (!bookingId || !userId) {
    throw new Error("Booking ID and user ID are required.");
  }

  const bookingRef = doc(db, "bookings", bookingId);
  const slotRef = doc(db, "takenSlots", bookingId);

  try {
    await runTransaction(db, async (transaction) => {
      const bookingSnapshot = await transaction.get(bookingRef);
      const slotSnapshot = await transaction.get(slotRef);

      if (!bookingSnapshot.exists()) {
        throw new Error("Booking not found.");
      }

      const booking = bookingSnapshot.data();

      if (booking.userId !== userId) {
        throw new Error("You cannot cancel another user's booking.");
      }

      if (booking.status !== "booked") {
        throw new Error("This booking is not active.");
      }

      transaction.update(bookingRef, {
        status: "cancelled",
        cancelledAt: serverTimestamp(),
      });

      if (slotSnapshot.exists()) {
        transaction.delete(slotRef);
      }
    });

    return { success: true };
  } catch (error) {
    throw new Error(error.message || "Unable to cancel booking.");
  }
}