import Button from "./Button";
import Card from "./Card";

export  default function BookingCard({ booking, onCancel }) {
    return (
        <card className="flex flex=col">
            <p className="text-[10px] font-bold uppercase tracking-wide text-brand-700">
                {booking.serviceName}
            </p>
            <h3 className="mt-1 text-lg font-bold">
                {booking.date} at {booking.time}
            </h3>
            <p className="mt-1 text-sm text-ink-muted">
                With {booking.doctorName}
            </p>
            <Button
            variant="secondary"
            className="mt-4"
            onClick={onCancel}
            >
                Cancel Booking
            </Button>
        </card>
    )
}