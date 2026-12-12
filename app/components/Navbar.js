import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b bg-white text-gray-800">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">

        <Link href="/" className="text-2xl font-bold">
          SlotEase
        </Link>

        <div className="flex flex-wrap items-center gap-6">

          <Link href="/">
            Find a Doctor
          </Link>

          <Link href="/my-bookings">
            My Bookings
          </Link>

          <Link href="/login">
            Log In
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white"
          >
            Sign Up
          </Link>

        </div>
      </div>
    </nav>
  );
}