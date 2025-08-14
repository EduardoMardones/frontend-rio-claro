import { Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "./CircularProgress";

interface SensorCardProps {
  sensorName: string;
  waterLevel: number;
  riskLevel: string;
  batteryLevel: number;
  nextMaintenance: string;
  RiskIcon: React.ElementType;  // Icono que se pasa como prop
  riskColor: string;            // Color del texto del riskLevel
}

export function SensorCard({
  sensorName,
  waterLevel,
  riskLevel,
  batteryLevel,
  nextMaintenance,
  RiskIcon,
  riskColor,
}: SensorCardProps) {
  return (
    <Card className="w-80 p-0 overflow-hidden border-0 shadow-sm">
      <div className="bg-[#4f92e2] text-white p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xl opacity-90">{sensorName}</span>
          {/* Puedes cambiar este icono fijo si quieres */}
        </div>
        <div className="text-2xl font-bold mb-1">Nivel Actual: {waterLevel} cm</div>
        <div className="flex items-center gap-1 text-sm opacity-90">
          <RiskIcon className={`w-7 h-7 ${riskColor}`} />
          <span className={`font-bold text-2xl ${riskColor}`}>{riskLevel}</span>
        </div>
      </div>
      <div className="p-4 bg-white">
        <div className="mb-4">
          <div className="text-sm text-gray-600 mb-2">Nivel de Batería</div>
          <div className="flex items-center gap-3">
            <CircularProgress value={batteryLevel} />
            <span className="text-xl font-semibold text-[#4f92e2]">{batteryLevel}%</span>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Calendar className="w-4 h-4" />
          <span>Próximo mantenimiento: {nextMaintenance}</span>
        </div>
      </div>
    </Card>
  );
}
