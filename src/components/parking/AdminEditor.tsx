"use client";

import { ParkingSpot } from "@/lib/types";
import { useParksStore } from "@/lib/parks-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function AdminEditor({ spot }: { spot: ParkingSpot | null }) {
  const { upsertPark, deletePark } = useParksStore();

  const [name, setName] = useState("");
  const [lat, setLat] = useState("-6.914744");
  const [lng, setLng] = useState("107.60981");
  const [pricingType, setPricingType] = useState<"PER_HOUR" | "FLAT">("PER_HOUR");
  const [rate, setRate] = useState(3000);
  const [carCap, setCarCap] = useState(40);
  const [carAvail, setCarAvail] = useState(10);
  const [motorCap, setMotorCap] = useState(120);
  const [motorAvail, setMotorAvail] = useState(50);

  useEffect(() => {
    if (!spot) return;
    setName(spot.name);
    setLat(String(spot.lat));
    setLng(String(spot.lng));
    setPricingType(spot.pricing.type);
    setRate(spot.pricing.rate);
    setCarCap(spot.car.capacity);
    setCarAvail(spot.car.available);
    setMotorCap(spot.motor.capacity);
    setMotorAvail(spot.motor.available);
  }, [spot]);

  return (
    <div className="rounded-2xl border p-4 space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-2">
          <div className="text-sm font-medium">Nama</div>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Pricing</div>
          <div className="flex gap-2">
            <Select value={pricingType} onValueChange={(v: any) => setPricingType(v)}>
              <SelectTrigger className="w-[160px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="PER_HOUR">Per Jam</SelectItem>
                <SelectItem value="FLAT">Sekali Bayar</SelectItem>
              </SelectContent>
            </Select>
            <Input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value))} />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Latitude</div>
          <Input value={lat} onChange={(e) => setLat(e.target.value)} />
        </div>
        <div className="space-y-2">
          <div className="text-sm font-medium">Longitude</div>
          <Input value={lng} onChange={(e) => setLng(e.target.value)} />
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Mobil (capacity/available)</div>
          <div className="flex gap-2">
            <Input type="number" value={carCap} onChange={(e) => setCarCap(Number(e.target.value))} />
            <Input type="number" value={carAvail} onChange={(e) => setCarAvail(Number(e.target.value))} />
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-sm font-medium">Motor (capacity/available)</div>
          <div className="flex gap-2">
            <Input type="number" value={motorCap} onChange={(e) => setMotorCap(Number(e.target.value))} />
            <Input type="number" value={motorAvail} onChange={(e) => setMotorAvail(Number(e.target.value))} />
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          className="rounded-xl"
          onClick={() =>
            upsertPark({
              id: spot?.id,
              name,
              lat: Number(lat),
              lng: Number(lng),
              pricing: { type: pricingType, rate },
              car: { capacity: carCap, available: carAvail },
              motor: { capacity: motorCap, available: motorAvail },
            } as any)
          }
        >
          {spot ? "Update" : "Create"}
        </Button>

        {spot && (
          <Button
            variant="destructive"
            className="rounded-xl"
            onClick={() => deletePark(spot.id)}
          >
            Delete
          </Button>
        )}
      </div>
    </div>
  );
}
