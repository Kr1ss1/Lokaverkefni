export interface OpeningHours {
  days: string;
  hours: string;
}

export interface DaySchedule {
  open: string;
  close: string;
}

export const openingHours: OpeningHours[] = [
  { days: "Mán–fim", hours: "11:30–21:00" },
  { days: "Fös–lau", hours: "11:30–22:00" },
  { days: "Sun", hours: "12:00–21:00" },
];

export const schedule: DaySchedule[] = [
  { open: "12:00", close: "21:00" },
  { open: "11:30", close: "21:00" },
  { open: "11:30", close: "21:00" },
  { open: "11:30", close: "21:00" },
  { open: "11:30", close: "21:00" },
  { open: "11:30", close: "22:00" },
  { open: "11:30", close: "22:00" },
];

function toMinutes(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

export function getOpenStatus(now: Date) {
  const today = schedule[now.getDay()];
  const minutes = now.getHours() * 60 + now.getMinutes();

  if (minutes < toMinutes(today.open)) {
    return { isOpen: false, text: `Lokað, opnar kl. ${today.open}` };
  }
  if (minutes < toMinutes(today.close)) {
    return { isOpen: true, text: `Opið til ${today.close}` };
  }

  const tomorrow = schedule[(now.getDay() + 1) % 7];
  return { isOpen: false, text: `Lokað, opnar á morgun kl. ${tomorrow.open}` };
}
