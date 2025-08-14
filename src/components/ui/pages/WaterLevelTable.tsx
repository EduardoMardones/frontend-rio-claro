import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Controls from "@/components/ui/Controls";
import DataTable from "@/components/ui/DataTable";
import Pagination from "@/components/ui/Pagination";
import Sidebar from "@/components/ui/Sidebar";
import { UserCheck, Activity, User, BarChart3, Database, MapPin } from "lucide-react";

export default function WaterLevelDashboard() {
  const tableData = [
    { id: 549, fecha: "09/07/2025", hora: "09:45", sensor: 1, peligro: "Normal", nivel: 82, balance: -1, ubicacion: "Entrada Norte" },
    { id: 548, fecha: "09/07/2025", hora: "09:45", sensor: 2, peligro: "Bajo", nivel: 83, balance: +2, ubicacion: "Entrada Sur" },
    { id: 547, fecha: "09/07/2025", hora: "09:30", sensor: 1, peligro: "Normal", nivel: 82, balance: -2, ubicacion: "Entrada Norte" },
    { id: 546, fecha: "09/07/2025", hora: "09:30", sensor: 2, peligro: "Normal", nivel: 81, balance: +1, ubicacion: "Entrada Sur" },
    { id: 545, fecha: "09/07/2025", hora: "09:15", sensor: 1, peligro: "Normal", nivel: 80, balance: -3, ubicacion: "Entrada Norte" },
  ];

  const sidebarItems = [
  { icon: BarChart3, label: "Nivel Sensores", active: false, route: "/nivel-sensores" },
  { icon: Database, label: "Registro Histórico", active: true, route: "/registro-historico" },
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
          <PageHeader title="Registro Histórico" Icon={Database} />
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <Controls />
            <DataTable data={tableData} />
            <Pagination />
          </div>
        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
