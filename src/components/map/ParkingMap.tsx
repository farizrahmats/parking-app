"use client";

import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// supaya leaflet tidak SSR
const MapInner = dynamic(() => import("./ParkingMapInner"), { ssr: false });

export default function ParkingMap() {
  return <MapInner />;
}
