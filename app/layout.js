
import { AuthContextProvider } from "../lib/auth-context";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "SlotEase",
  description: "Doctor Appointment Booking System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <AuthContextProvider>
          <Navbar />

          <main className="mx-auto w-full max-w-5xl px-4 py-6 md:py-10">
            {children}
          </main>
        </AuthContextProvider>
      </body>
    </html>
  );
}
