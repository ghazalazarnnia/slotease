"use client";

import { useState } from "react";
import Link from "next/link";
import { useUserAuth } from "../../lib/auth-context";

export default function Page() {
    const { user, signUp } = useUserAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }
        try {
            await signUp(email, password);
        }
        catch (error) {
            console.error(error);
            setError("Sign up failed. This email may already have an account.");
        }
    };

    if (user) {
        return (
            <main className="p-8">
                <h1 className="text-3xl font-bold text-brand-700">Account created</h1>
                <p className="mt-2 text-ink-muted">Welcome, {user.email}!</p>
                <Link href="/my-bookings" className="mt-4 inline-block font-bold text-brand-600 hover:underline">
                Go To My Bookings
                </Link>
            </main>
        )
    }

    return (
        <main className="p-8">
            <h1 className="text-3xl font-bold text-brand-700">Create an account</h1>
            <form
            onSubmit={handleSubmit}
            className="mt-4 flex max-w-md flex-col gap-3 rounded-card border border-line bg-card p-6"
            >
                <label htmlFor="email" className="font-bold text-ink">Email:</label>
                <input
                id="email" type="email" required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-btn border border-line p-2 text-ink"
                />
                <label htmlForm="password" className="font-bold text-ink">Password:</label>
                <input
                id="password" type="password" required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-btn border border-line p-2 text-ink"
                />
                <label htmlFor="confirm" className="font-bold text-ink">Confirm password:</label>
                <input
                id="confirm" type="password" required
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="rounded-btn border border-line p-2 text-ink"
                />
                <button type="submit" className="rounded-btn bg-brand-600 p-2 font-bold text-white hover:bg-brand-700">
                    Sign Up
                </button>
            </form>
            {error && <p className="mt-2 text-ret-600">{error}</p>}
            {password.length > 0 && password.length < 6 && (
                <p className="mt-2 text-ink-muted">Password must be at least 6 characters</p>
            )}
            <p className="mt-4 text-ink-muted">
                Already have an account?{" "}
                <Link href="/login" className="font-bold text-brand-600 hover:underline">Log in</Link>
            </p>
        </main>
    )
}