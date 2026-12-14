export default function BookingSummary({
  serviceName,
  date,
  time,
  onConfirm,
  loading,
  disabled,
}) {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 text-gray-900 shadow-sm">
      <h2 className="text-lg font-semibold">Booking summary</h2>
      <dl className="flex flex-col gap-2">
        <div className="flex justify-between gap-4">
          <dt className="text-gray-600">Service</dt><dd className="font-medium">{serviceName}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-gray-600">Date</dt>
          <dd className="font-medium">{date || "Not selected"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-gray-600">Time</dt>
          <dd className="font-medium">{time || "Not selected"}</dd>
        </div>
      </dl>
      <button
        type="button"
        onClick={onConfirm}
        disabled={disabled || loading}
        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-600/40 disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        {loading ? "Booking..." : "Confirm booking"}
      </button>
    </div>
  );
}
