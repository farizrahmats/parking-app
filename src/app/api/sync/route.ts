import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";
import { ParkingSpot } from "@/lib/types";

export async function PUT(req: Request) {
  const body = (await req.json()) as { parks: ParkingSpot[] };

  const filePath = path.join(
    process.cwd(),
    "public",
    "data",
    "parks.json"
  );

  fs.writeFileSync(filePath, JSON.stringify(body.parks, null, 2));
  return NextResponse.json({ success: true });
}
