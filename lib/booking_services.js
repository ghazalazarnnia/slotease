import { db } from "./firebase";
import { collection, getDocs, query, where, doc, deleteDoc, } from "firebase/firestore";

export const getMyBookings = async (userId) => {
    try {
        const q = query(
            collection(db, "bookings"),
            where("userId", "==", userId)
        )
        const snapshot = await getDocs(q);
        return snapshot.docs.map((bookingDoc) => ({
            id: bookingDoc.id,
            ...bookingDoc.data(),
        }));
    }
    catch (error) {
        console.error(error);
        return [];
    }
}

export const cancelBooking = async (id) => {
    try {
        const docRef = doc(db, "bookings", id);
        await deleteDoc(dodRef);
    }
    catch (error) {
        console.error("Error in cancelBooking:", error);
    }
}