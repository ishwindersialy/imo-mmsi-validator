// IMO number: 7 digits. Multiply the first six by 7,6,5,4,3,2 and add them up.
// The last digit of that total must equal the 7th digit.
export function checkImo(input) {
  const digits = input.trim().replace(/^IMO\s*/i, "");
  if (!/^\d{7}$/.test(digits)) {
    return { valid: false, reason: "An IMO number has exactly 7 digits" };
  }
  let total = 0;
  for (let i = 0; i < 6; i++) {
    total += Number(digits[i]) * (7 - i);
  }
  const expected = total % 10;
  if (expected !== Number(digits[6])) {
    return { valid: false, reason: `Check digit should be ${expected}` };
  }
  return { valid: true, reason: "Check digit is correct" };
}

// Starter list only. Add more from the ITU table of MIDs.
export const FLAGS = {
  232: "United Kingdom",
  419: "India",
  477: "Hong Kong",
  531: "Laos",
  563: "Singapore",
  636: "Liberia",
};

// Ship MMSI: 9 digits. The first three (the MID) show the flag.
export function checkMmsi(input) {
  const digits = input.trim();
  if (!/^\d{9}$/.test(digits)) {
    return { valid: false, reason: "An MMSI has exactly 9 digits" };
  }
  if (!/^[2-7]/.test(digits)) {
    return { valid: false, reason: "A ship's MMSI starts with 2 to 7" };
  }
  const mid = digits.slice(0, 3);
  const flag = FLAGS[mid] ?? "not in my list yet";
  return { valid: true, reason: `MID ${mid}, flag: ${flag}` };
}
