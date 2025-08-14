import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Sidebar from "@/components/ui/Sidebar";
import { Activity,UserCheck, User, BarChart3, Database, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { SensorCard } from "../SensorCard";
import { WaterLevelChart } from "@/components/ui/WaterLevelChart";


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
    riskColor: "text-[#82ffb7]", // verde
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
    riskColor: "text-[#C7417B]", // rojo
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
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6 flex flex-wrap gap-6 ">
            {sensors.map((sensor) => (
          <SensorCard key={sensor.sensorId} {...sensor} />
        ))}
        
          </div>
          <WaterLevelChart sensorId="1" />

        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
