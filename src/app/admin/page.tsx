"use client";

import { useMemo } from "react";
import { useParksStore } from "@/lib/parks-store";
import AdminEditor from "@/components/parking/AdminEditor";

export default function AdminPage() {
  const { role, parks, selectedId } = useParksStore();
  const spot = useMemo(() => parks.find((p) => p.id === selectedId) ?? null, [parks, selectedId]);

  if (role !== "ADMIN") {
    return <div className="p-6">Akses ditolak. Ganti role ke ADMIN.</div>;
  }

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-4">
      <div className="text-xl font-semibold">Admin Editor</div>
      <div className="text-sm opacity-70">
        Klik marker di map (home) untuk memilih spot lalu edit di sini, atau buat baru.
      </div>
      <AdminEditor spot={spot} />
    </div>
  );
}
