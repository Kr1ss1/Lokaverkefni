export interface OpeningHours {
  days: string;
  hours: string;
}

export const openingHours: OpeningHours[] = [
  { days: "Mán–fim", hours: "11:30–21:00" },
  { days: "Fös–lau", hours: "11:30–22:00" },
  { days: "Sun", hours: "12:00–21:00" },
];
