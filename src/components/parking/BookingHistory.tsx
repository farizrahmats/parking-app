"use client";

import { useParksStore } from "@/lib/parks-store";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function BookingHistory() {
  const bookings = useParksStore((s) => s.bookings);

  if (!bookings.length) {
    return (
      <Card>
        <CardContent className="p-4 text-sm opacity-70">
          Belum ada riwayat booking.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardContent className="p-4 space-y-3">
        <div className="font-semibold">Riwayat Booking</div>

        {bookings.map((b) => (
          <div key={b.id} className="rounded-lg border p-3 text-sm space-y-1">
            <div className="flex justify-between">
              <div className="font-medium">{b.spotName}</div>
              <Badge>{b.vehicleType}</Badge>
            </div>

            <div>
              {b.qty} slot • {b.hours} jam
            </div>

            <div className="font-semibold">
              Rp {b.totalCost.toLocaleString("id-ID")}
            </div>

            <div className="text-xs opacity-60">
              {new Date(b.createdAt).toLocaleString("id-ID")}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
