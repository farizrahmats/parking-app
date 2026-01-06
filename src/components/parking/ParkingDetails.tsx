"use client";

import { useMemo } from "react";
import { useParksStore } from "@/lib/parks-store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import BookingDialog from "./BookingDialog";
import { formatPrice } from "@/lib/price";

export default function ParkingDetails() {
  const { parks, selectedId } = useParksStore();
  const spot = useMemo(
    () => parks.find((p) => p.id === selectedId) ?? null,
    [parks, selectedId]
  );

  if (!spot) {
    return (
      <Card className="rounded-2xl">
        <CardContent className="p-6 text-sm opacity-80">
          Klik marker di map untuk melihat detail parkir.
        </CardContent>
      </Card>
    );
  }

  const carPct = Math.round((spot.car.available / spot.car.capacity) * 100);
  const motorPct = Math.round(
    (spot.motor.available / spot.motor.capacity) * 100
  );

  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="text-lg font-semibold">{spot.name}</div>
            <div className="text-sm opacity-80">{spot.address ?? "—"}</div>
          </div>
          <Badge variant="secondary">Tarif berbeda</Badge>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border p-3">
            <div className="text-sm font-medium">Motor</div>
            <div className="text-lg font-semibold">
              {formatPrice(spot.pricing.motor)}
            </div>
            <div className="text-xs opacity-70">
              Sisa {spot.motor.available}/{spot.motor.capacity}
            </div>
          </div>

          <div className="rounded-xl border p-3">
            <div className="text-sm font-medium">Mobil</div>
            <div className="text-lg font-semibold">
              {formatPrice(spot.pricing.car)}
            </div>
            <div className="text-xs opacity-70">
              Sisa {spot.car.available}/{spot.car.capacity}
            </div>
          </div>
        </div>

        <div className="text-xs opacity-70">
          Terakhir update: {new Date(spot.updatedAt).toLocaleString("id-ID")}
        </div>

        <BookingDialog spot={spot} />
      </CardContent>
    </Card>
  );
}
