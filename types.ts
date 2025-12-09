export interface WeekData {
  price: string;
  booked: boolean;
  note: string;
}

export interface CalendarState {
  [key: string]: WeekData; // Key format: "year-week", e.g., "2024-1"
}

export enum SectionId {
  HOME = 'home',
  APPARTEMENT = 'appartement',
  GALLERY = 'fotos',
  KALENDER = 'kalender',
  CONTACT = 'contact',
}
