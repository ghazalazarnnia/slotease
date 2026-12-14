"use client"

import Link from "next/link";
import { useUserAuth } from "../../lib/auth-context";

export default function Page() {
    const { user, loading } = useUserAuth();

if (loading) {
    return <p className="p-8 text-ink-muted">Loading...</p>;
}

if (!user) {
    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold text-brand-700">You must sign in first.</h1>
            <p className="mt-2 text-ink-muted">Booking is only for logged in users.</p>
            <Link href="/login" className="mt-4 inline-block font-bold text-brand-600 hover:underline">
            Go to Login
            </Link>
        </main>
    )
}
}
