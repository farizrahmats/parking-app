export type PricingRule  =
  | { type: "PER_HOUR"; rate: number }
  | { type: "FLAT"; rate: number };

export type VehicleSlot = {
  capacity: number;
  available: number;
};

export type ParkingSpot = {
  id: string;
  name: string;
  lat: number;
  lng: number;

  pricing: {
    car: PricingRule;
    motor: PricingRule;
  };

  car: {
    capacity: number;
    available: number;
  };

  motor: {
    capacity: number;
    available: number;
  };

  updatedAt: string;
};

export type BookingPayload = {
  spotId: string;
  vehicleType: "car" | "motor";
  qty: number;
  hours: number;
  userName: string;
};

export type BookingRecord = {
  id: string;
  spotId: string;
  spotName: string;
  vehicleType: "car" | "motor";
  qty: number;
  hours: number;
  pricePerUnit: number;
  totalCost: number;
  userName: string;
  createdAt: string;
};
