"use client";

import { useState } from "react";
import { ParkingSpot } from "@/lib/types";
import { useParksStore } from "@/lib/parks-store";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { calculateCost, formatPrice } from "@/lib/price";

export default function BookingDialog({ spot }: { spot: ParkingSpot }) {
  const book = useParksStore((s) => s.book);

  const [vehicleType, setVehicleType] = useState<"car" | "motor">("car");
  const [qty, setQty] = useState(1);
  const [hours, setHours] = useState(1);
  const [userName, setUserName] = useState("User");

  const priceRule = spot.pricing[vehicleType];
  const estimatedCost = calculateCost(priceRule, hours);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full rounded-xl">Pesan Parkir</Button>
      </DialogTrigger>

      <DialogContent className="rounded-2xl">
        <DialogHeader>
          <DialogTitle>Pesan Parkir — {spot.name}</DialogTitle>
        </DialogHeader>

        <div className="space-y-3">
          <div className="space-y-2">
            <div className="text-sm font-medium">Nama</div>
            <Input
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">Jenis Kendaraan</div>
            <Select
              value={vehicleType}
              onValueChange={(v: any) => setVehicleType(v)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="car">Mobil</SelectItem>
                <SelectItem value="motor">Motor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">Jumlah Slot</div>
            <Input
              type="number"
              min={1}
              value={qty}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            />
          </div>

          <div className="space-y-2">
            <div className="text-sm font-medium">Durasi (Jam)</div>
            <Input
              type="number"
              min={1}
              placeholder="Durasi (jam)"
              value={hours}
              onChange={(e) => setHours(Number(e.target.value))}
            />
          </div>

          <div className="rounded-lg bg-muted p-3 text-sm">
            <div>Tarif: {formatPrice(priceRule)}</div>
            <div className="font-semibold">
              Estimasi biaya: Rp {estimatedCost.toLocaleString("id-ID")}
            </div>
          </div>

          <Button
            className="w-full rounded-xl"
            onClick={() => {
              book({ spotId: spot.id, vehicleType, qty, hours, userName });
            }}
          >
            Konfirmasi Pesan
          </Button>

          <div className="text-xs opacity-70">
            Setelah pesan, kuota langsung berkurang (tersimpan sebagai draft
            sampai sync).
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
