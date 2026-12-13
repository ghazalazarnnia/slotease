import { Suspense } from "react";
import BookingForm from "@/app/components/BookingForm";

export default function BookPage() {
  return (
    <Suspense fallback={<p className="px-6 py-8">Loading booking page...</p>}>
      <BookingForm />
    </Suspense>
  );
}
