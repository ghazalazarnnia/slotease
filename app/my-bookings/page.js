"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useUserAuth } from "../../lib/auth-context";
import { getMyBookings, cancelBooking } from "../../lib/booking_services";
import BookingCard from "../components/BookingCard";
import { useRouter } from "next/navigation";
import { collection, query, where, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import PageHeader from "../components/PageHeader";

export default function Page() {
    const { user, loading, logOut } = useUserAuth();
    const [bookings, setBookings] = useState([]);
    const router = useRouter();
    const [fetching, setFetching] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            const myBookings = await getMyBookings(user.uid);
            setBookings(myBookings || []);
        }
        if (user) {
            fetchBookings();
        }
    }, [user]);

    const handleCancel = async (id) => {
        await cancelBooking(id);
        setBookings(bookings.filter((booking) => booking.id !== id))
    }

    const handleLogOut = async () => {
        await logOut();
        router.replace("/");
    }
    
    if (loading) {
        return <p className="p-8 text-ink-muted">Loading...</p>
    }
    if (!user) {
        return (
            <main className="p-8">
                <h1 className="text-2xl font-bold text-brand-700">You must sign in first.</h1>
                <p className="mt-2 text-ink-muted">My Bookings is only for logged in users.</p>
                <Link href="/login" className="mt-4 inline-block font-bold text-brand-600 hover:underline">
                Go to Login
                </Link>
            </main>
        )
    }
    return (
        <main className="p-8">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-brand-700">My Bookings</h1>
                <button
                onClick={logOut}
                className="rounded-btn border border-line bg-card p-2 font-bold text-ink hover:bg-page"
                >
                    Log Out
                </button>
            </div>
            <p className="mt-2 text-ink-muted">Signed in as {user.email}</p>
            {bookings.length === 0 && (
                <p className="mt-6 text-ink-muted">You have no bookings yet.</p>
            )}
            <div className="mt-6 flex flex-col gap-4">
                {bookings.map((booking) => (
                    <BookingCard
                    key={booking.id}
                    booking={booking}
                    onCancel={() => handleCancel(booking.id)}
                    />
                ))}
            </div>
        </main>
    )
}