
import {
  collection,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import { db } from "../lib/firebase";

/**
 * @param {string} serviceId
 * @param {string} date - YYYY-MM-DD
 * @returns {Promise<string[]>}
 */
export async function getTakenSlots(serviceId, date) {
  if (!serviceId || !date) {
    throw new Error("Service ID and date are required.");
  }

  try {
    const slotsRef = collection(db, "takenSlots");

    const slotsQuery = query(
      slotsRef,
      where("serviceId", "==", serviceId),
      where("date", "==", date)
    );

    const snapshot = await getDocs(slotsQuery);

    return snapshot.docs.map((document) => {
      return document.data().time;
    });
  } catch (error) {
    console.error("Error retrieving taken slots:", error);
    throw new Error("Unable to retrieve available time slots.");
  }
}
