export default function DatePicker({ value, onChange }) {
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="booking-date" className="font-medium">
        Choose a date
      </label>
      <input
        id="booking-date"
        type="date"
        min={today}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/30 sm:w-64"
      />
    </div>
  );
}
