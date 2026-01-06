import { create } from "zustand";
import { ParkingSpot, BookingPayload, BookingRecord } from "@/lib/types";
import { loadDraft, saveDraft, clearDraft } from "@/lib/storage";
import { calculateCost } from "./price";
import { nanoid } from "nanoid";

type Role = "ADMIN" | "USER";

type Store = {
  role: Role;
  parks: ParkingSpot[];
  bookings: BookingRecord[];
  selectedId: string | null;
  isDirty: boolean;

  init: () => Promise<void>;
  select: (id: string | null) => void;
  setRole: (role: Role) => void;

  book: (payload: BookingPayload) => void;

  syncToServer: () => Promise<void>;
  discardDraft: () => void;
};

export const useParksStore = create<Store>((set, get) => ({
  role: "USER",
  parks: [],
  bookings: [],
  selectedId: null,
  isDirty: false,

  init: async () => {
    const res = await fetch("/api/parks");
    const serverData = await res.json();

    const draft = loadDraft<{ parks: ParkingSpot[]; bookings: BookingRecord[] }>();

    set({
      parks: draft?.parks ?? serverData,
      bookings: draft?.bookings ?? [],
      isDirty: !!draft,
    });
  },

  select: (id) => set({ selectedId: id }),

  setRole: (role) => set({ role }),

  book: ({ spotId, vehicleType, qty, hours, userName }) => {
    const parks = [...get().parks];
    const bookings = [...get().bookings];

    const idx = parks.findIndex((p) => p.id === spotId);
    if (idx < 0) return;

    const spot = parks[idx];
    const slot = spot[vehicleType];
    const priceRule = spot.pricing[vehicleType];

    if (slot.available < qty) {
      throw new Error("Slot parkir tidak cukup");
    }

    slot.available -= qty;
    spot.updatedAt = new Date().toISOString();

    const totalCost = calculateCost(priceRule, hours);

    bookings.unshift({
        id: nanoid(),
        spotId,
        spotName: spot.name,
        vehicleType,
        qty,
        hours,
        pricePerUnit: priceRule.rate,
        totalCost,
        userName,
        createdAt: new Date().toISOString(),
    });

    saveDraft({parks, bookings});
    set({ parks, bookings, isDirty: true });
  },

  syncToServer: async () => {
    const parks = get().parks;

    const res = await fetch("/api/sync", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ parks }),
    });

    if (!res.ok) {
      throw new Error("Gagal sync ke server");
    }

    clearDraft();
    set({ isDirty: false });
  },

  discardDraft: () => {
    clearDraft();
    get().init();
  },
}));
