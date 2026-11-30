function getMonthName(number) {
  if (!Number.isInteger(number) || number < 1 || number > 12) {
    throw new Error("Invalid month number. Please provide a number between 1 and 12.");
  }

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ];

  return months[number - 1];
}

module.exports = getMonthName;