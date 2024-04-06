
export function getMonday() {
  const today = new Date();

  // Calculate the number of days to subtract to get to Monday (0=Sunday, 1=Monday, ..., 6=Saturday)
  const dayOfWeek = today.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday
  const daysToMonday = dayOfWeek === 0 ? 6 : 1 - dayOfWeek; // If today is Sunday, go back 6 days to Monday, otherwise go back to Monday of the current week

  // Calculate the date of Monday
  const mondayDate = new Date(today);
  mondayDate.setDate(today.getDate() + daysToMonday);

  // Set startDate to the Monday date at 00:00:00 time
  const startDate = new Date(
    mondayDate.getFullYear(),
    mondayDate.getMonth(),
    mondayDate.getDate(),
    0,
    0,
    0,
    0
  );
  return startDate;
}


export function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}