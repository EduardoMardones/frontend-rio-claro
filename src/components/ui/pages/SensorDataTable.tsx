import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Controls from "@/components/ui/Controls";
import SensorTable from "@/components/ui/SensorTable";
import Pagination from "@/components/ui/Pagination";
import Sidebar from "@/components/ui/Sidebar";
import { User, BarChart3, Database, MapPin, Activity, UserCheck } from "lucide-react";

export default function SensorDataTable() {
  const rows = [
  { id: 1, nombre: "Sensor 1", modelo: "Siemens xp4", encargado: "Juan Morales", latitud: "-39.2781", longitud: "-71.9123", ultMantenimiento: "03/05/2025" },
  { id: 2, nombre: "Sensor 2", modelo: "Siemens xp4", encargado: "Raúl Molina", latitud: "-39.2541", longitud: "-71.9693", ultMantenimiento: "04/05/2025" },
];

  const sidebarItems = [
  { icon: BarChart3, label: "Nivel Sensores", active: false, route: "/nivel-sensores" },
  { icon: Database, label: "Registro Histórico", active: false, route: "/registro-historico" },
  { icon: User, label: "Registro Usuarios", active: false, route: "/registro-usuarios" },
  { icon: Activity, label: "Registro Estaciones", active: true, route: "/registro-estaciones" },
  { icon: UserCheck, label: "Crear Usuario", active: false, route: "/crear-usuario" },
  { icon: MapPin, label: "Crear Estación", active: false, route: "/crear-estacion" },
];


  return (
    <div className="min-h-screen bg-[#f1f7fd]">
      <Header />
      <div className="flex">
        <div className="flex-1 p-6">
          <PageHeader title="Registro de Estaciones" Icon={MapPin} />
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <Controls />
            <SensorTable data={rows} />

            <Pagination />
          </div>
        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
