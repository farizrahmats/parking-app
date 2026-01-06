"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";
import { useParksStore } from "@/lib/parks-store";

export default function TopBar() {
  const { init, role, setRole, isDirty, syncToServer, discardDraft } = useParksStore();

  useEffect(() => { init(); }, [init]);

  return (
    <div className="sticky top-0 z-10 backdrop-blur border-b bg-background/70">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="font-semibold">Parking Availability</div>
          {isDirty ? <Badge>Draft</Badge> : <Badge variant="secondary">Synced</Badge>}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant={role === "USER" ? "default" : "outline"}
            className="rounded-xl"
            onClick={() => setRole("USER")}
          >
            User
          </Button>
          <Button
            variant={role === "ADMIN" ? "default" : "outline"}
            className="rounded-xl"
            onClick={() => setRole("ADMIN")}
          >
            Admin
          </Button>

          <Button
            className="rounded-xl"
            variant="outline"
            onClick={() => discardDraft()}
          >
            Buang Draft
          </Button>

          <Button
            className="rounded-xl"
            onClick={async () => {
              await syncToServer();
              // simple alert; nanti bisa diganti toast
              alert("Sync berhasil. parks.json ter-update.");
            }}
          >
            Sync
          </Button>
        </div>
      </div>
    </div>
  );
}
