import ParkingMap from "@/components/map/ParkingMap";
import BookingHistory from "@/components/parking/BookingHistory";
import ParkingDetails from "@/components/parking/ParkingDetails";
import TopBar from "@/components/TopBar";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <TopBar />
      <div className="mx-auto max-w-6xl p-4 grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-4">
        <ParkingMap />
        <div className="space-y-4">
          <ParkingDetails />
          <BookingHistory />
        </div>
      </div>
    </main>
  );
}
