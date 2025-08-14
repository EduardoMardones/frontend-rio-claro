import { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { CircularProgress } from "./CircularProgress";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Configuración del icono de Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
});

interface SensorCardProps {
  sensorName: string;
  waterLevel: number;
  riskLevel: string;
  batteryLevel: number;
  nextMaintenance: string;
  RiskIcon: React.ElementType;  // Icono de riesgo
  riskColor: string;            // Color del riesgo
  locationCoords?: [number, number]; // Coordenadas opcionales para el mapa
}

export function SensorCard({
  sensorName,
  waterLevel,
  riskLevel,
  batteryLevel,
  nextMaintenance,
  RiskIcon,
  riskColor,
  locationCoords = [-39.2706178, -71.9508143], // Pucón por defecto
}: SensorCardProps) {
  const [showMap, setShowMap] = useState(false);

  return (
    <Card className="w-80 p-0 overflow-hidden border-0 shadow-sm">
      <div className="bg-[#4f92e2] text-white p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xl opacity-90">{sensorName}</span>
          <MapPin
            className="cursor-pointer w-6 h-6"
            onClick={() => setShowMap(!showMap)}
          />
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
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <Calendar className="w-4 h-4" />
          <span>Próximo mantenimiento: {nextMaintenance}</span>
        </div>

        {/* Mapa desplegable */}
        {showMap && (
          <div className="h-64 w-full rounded-lg overflow-hidden">
            <MapContainer
              center={locationCoords}
              zoom={13}
              scrollWheelZoom={true}
              style={{ height: "100%", width: "100%" }}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              />
              <Marker position={locationCoords}>
                <Popup>{sensorName} - Ubicación del sensor</Popup>
              </Marker>
            </MapContainer>
          </div>
        )}
      </div>
    </Card>
  );
}
