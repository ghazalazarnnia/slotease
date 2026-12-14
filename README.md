# SlotEase

SlotEase is a doctor appointment booking web app. Customers can create an
account, log in, choose a date and time slot, and book an appointment.
They can also view and cancel their own bookings.

## Live link

https://slotease.vercel.app

## How to run it locally

1. Clone this repo and run: npm install
2. Ensure you have the .env.local file with the firebase keys
   NEXT_PUBLIC_FIREBASE_API_KEY=...
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=...
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=...
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=...
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
   NEXT_PUBLIC_FIREBASE_APP_ID=...
   NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID=...
3. Run: npm install
4. Run: npm run dev
5. Open http://localhost:3000

## Features

- Sign up, log in and log out with Firebase Authentication
- Protected Book and My Bookings pages (logged-out users are redirected to login)
- Book an appointment by choosing a date and time slot
- My Bookings page to view and cancel your own bookings
- Bookings stored in Cloud Firestore

## Technologies

Next.js (App Router), React, Tailwind CSS, Firebase (Auth + Cloud Firestore), GitHub, Vercel
