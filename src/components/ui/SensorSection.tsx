import { WaterLevelChart } from "./WaterLevelChart";
import { SensorCard } from "./SensorCard";

interface SensorSectionProps {
  sensorId: string;
  sensorName: string;
  location: string;
  waterLevel: number;
  riskLevel: string;
  batteryLevel: number;
  nextMaintenance: string;
}

export function SensorSection({
  sensorId,
  sensorName,
  location,
  waterLevel,
  riskLevel,
  batteryLevel,
  nextMaintenance,
}: SensorSectionProps) {
  return (
    <div className="mb-12">
      <h3 className="text-[#4f92e2] text-lg font-medium mb-6">
        {sensorName} | Ubicación: {location}
      </h3>
      <div className="flex gap-6">
        <div className="flex-1">
          <WaterLevelChart sensorId={sensorId} />
        </div>
        <SensorCard
          sensorName={sensorName}
          waterLevel={waterLevel}
          riskLevel={riskLevel}
          batteryLevel={batteryLevel}
          nextMaintenance={nextMaintenance}
        />
      </div>
    </div>
  );
}
