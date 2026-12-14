"use client";

import { useState } from "react";
import Link from "next/link";
import { useUserAuth } from "../../lib/auth-context";

export default function Page() {
    const { user, logIn } = useUserAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await logIn(email, password);
        }
        catch (error) {
            console.error(error);
            setError("Login failed. Check your email and password.");
        }
    }

    if (user) {
        return (
            <main className="p-8">
                <h1 className="text-3xl font-bold text-brand-700">Welcome back</h1>
                <p className="mt-2 text-ink-muted">Signed in as {user.email}</p>
                <Link href="/my-bookings" className="mt-4 inline-block font-bold text-brand-600 hover:underline">
                Go To My Bookings
                </Link>
            </main>
        )
    }

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold text-brand-700">Log in</h1>
            <form
            onSubmit={handleSubmit}
            className="mt-4 flex max-w-md flex-col gap-3 rounded-card border border-line bg-card p-6"
            >
                <label htmlFor="email" className="font-bold text-ink">Email:</label>
                <input
                it="email" type="email" required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-btn border border-line p-2 text-ink"
                />
                <label htmlFor="password" className="font-bold text-ink">Password:</label>
                <input
                it="password" type="password" required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-btn border border-line p-2 text-ink"
                />
                <button type="submit" className="rounded-btn bg-brand-600 p-2 font-bold text-white hover:bg-brand-700">
                    Log In
                </button>
            </form>
            {error && <p className="mt-2 text-red-600">{error}</p>}
            <p className="mt-4 text-ink-muted">
                No account yet?{" "}
                <Link href="/signup" className="font-bold text-brand-600 hover:underline">Sign up</Link>
            </p>
        </main>
    )

}