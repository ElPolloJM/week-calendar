export const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const shifts = [
  { id: 1, day: "Monday", start: 7, finish: 10 },
  { id: 2, day: "Wednesday", start: 3, finish: 5 },
];

export function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

export function timeToNumber(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours;
}

export function calculateDurationInHs(end, start) {
  const endTime = timeToMinutes(end);
  const startTime = timeToMinutes(start);
  return (endTime - startTime) / 60;
}

export function assignBreakToShift(duration) {
  return duration >= 6 ? (duration -= 0.5) : duration;
}

export function getDateWeek(date) {
  const currentDate = typeof date === "object" ? date : new Date();
  const januaryFirst = new Date(currentDate.getFullYear(), 0, 1);
  const daysToNextMonday =
    januaryFirst.getDay() === 1 ? 0 : (7 - januaryFirst.getDay()) % 7;
  const nextMonday = new Date(
    currentDate.getFullYear(),
    0,
    januaryFirst.getDate() + daysToNextMonday
  );

  return currentDate < nextMonday
    ? 52
    : currentDate > nextMonday
    ? Math.ceil((currentDate - nextMonday) / (24 * 3600 * 1000) / 7)
    : 1;
}

export function getFirstMondayOfWeek(weekNo) {
  let year = new Date().getFullYear();

  // Test weekNo is an integer in range 1 to 53
  if (Number.isInteger(+weekNo) && weekNo > 0 && weekNo < 54) {
    // Get to Monday of first ISO week of year
    var firstMonday = new Date(year, 0, 4);
    firstMonday.setDate(firstMonday.getDate() + (1 - firstMonday.getDay()));

    // Add required weeks
    firstMonday.setDate(firstMonday.getDate() + 7 * (weekNo - 1));

    // Check still in correct year (e.g. weekNo 53 in year of 52 weeks)
    if (firstMonday.getFullYear() <= year) {
      return firstMonday;
    }
  }
  // If not an integer or out of range, return undefined
  return;
}
