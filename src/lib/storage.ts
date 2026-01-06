import { BookingRecord, ParkingSpot } from "./types";

const KEY = "parking_draft";

export const loadDraft = <T>() => {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(KEY);
  return raw ? (JSON.parse(raw) as T) : null;
};

export const saveDraft = <T>(data: T) => {
  localStorage.setItem(KEY, JSON.stringify(data));
};

export const clearDraft = () => {
  localStorage.removeItem(KEY);
};

export type DraftState = {
  parks: ParkingSpot[];
  bookings: BookingRecord[];
};
