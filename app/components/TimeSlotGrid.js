const SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
];

export default function TimeSlotGrid({ takenSlots, selected, onSelect }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="font-medium">Choose a time</p>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
        {SLOTS.map((slot) => {
          const taken = takenSlots.includes(slot);
          const isSelected = selected === slot;
          return (
            <button
              key={slot}
              type="button"
              disabled={taken}
              aria-pressed={isSelected}
              onClick={() => onSelect(slot)}
              className={`rounded-lg border px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-600/40 ${
                taken
                  ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400 line-through"
                  : isSelected
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-gray-300 bg-white text-gray-900 hover:border-blue-600"
              }`}
            >
              {slot}
            </button>
          );
        })}
      </div>
      {takenSlots.length > 0 && (
        <p className="text-sm text-gray-500">Greyed-out times are already booked.</p>
      )}
    </div>
  );
}
