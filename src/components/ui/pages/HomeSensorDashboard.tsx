import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Sidebar from "@/components/ui/Sidebar";
import { Activity, UserCheck, User, BarChart3, Database, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { SensorCard } from "../SensorCard";
import { WaterLevelChart } from "@/components/ui/WaterLevelChart";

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

export default function HomeSensorDashboard() {
  const sensors = [
  {
    sensorId: "1",
    sensorName: "Sensor 1",
    location: "Salida Sur",
    waterLevel: 82,
    riskLevel: "42 cm bajo riesgo",
    batteryLevel: 72,
    nextMaintenance: "23/09/2025",
    RiskIcon: ChevronDown,
    riskColor: "text-[#82ffb7]",
    coords: [-39.2706178, -71.9508143] as [number, number], // 👈 tupla fija
  },
  {
    sensorId: "2",
    sensorName: "Sensor 2",
    location: "Entrada Norte",
    waterLevel: 134,
    riskLevel: "10 cm alto riesgo",
    batteryLevel: 60,
    nextMaintenance: "23/09/2025",
    RiskIcon: ChevronUp,
    riskColor: "text-[#C7417B]",
    coords: [-39.2806178, -71.9408143] as [number, number], // 👈 tupla fija
  },
];

  const sidebarItems = [
    { icon: BarChart3, label: "Nivel Sensores", active: true, route: "/nivel-sensores" },
    { icon: Database, label: "Registro Histórico", active: false, route: "/registro-historico" },
    { icon: User, label: "Registro Usuarios", active: false, route: "/registro-usuarios" },
    { icon: Activity, label: "Registro Estaciones", active: false, route: "/registro-estaciones" },
    { icon: UserCheck, label: "Crear Usuario", active: false, route: "/crear-usuario" },
    { icon: MapPin, label: "Crear Estación", active: false, route: "/crear-estacion" },
  ];

  return (
    <div className="min-h-screen bg-[#f1f7fd]">
      <Header />
      <div className="flex">
        <div className="flex-1 p-6">
          <PageHeader title="Nivel de Sensores" Icon={BarChart3} />

          {/* Caja blanca que agrupa las tarjetas y el mapa */}
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <div className="grid grid-cols-3 gap-6">
              <SensorCard {...sensors[0]} />
              <SensorCard {...sensors[1]} />
              <div className="w-full h-[300px] rounded-lg overflow-hidden shadow">
                <MapContainer
                  center={sensors[0].coords}
                  zoom={13}
                  scrollWheelZoom={true}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  {sensors.map((sensor) => (
                    <Marker key={sensor.sensorId} position={sensor.coords}>
                      <Popup>
                        {sensor.sensorName} - {sensor.location}
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>
            </div>
          </div>

          {/* Gráfico debajo de todo el bloque */}
          <WaterLevelChart sensorId="1" />
        </div>

        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
