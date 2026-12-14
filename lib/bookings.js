export async function getTakenSlots(serviceId, date) {
  return ["10:00", "14:30"];
}

export async function saveBooking({ userId, serviceId, date, time }) {
  return `${serviceId}_${date}_${time}`;
}
