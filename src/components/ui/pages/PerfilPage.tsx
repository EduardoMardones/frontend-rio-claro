import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Sidebar from "@/components/ui/Sidebar";
import { UserCheck, User, BarChart3, Database, MapPin, Activity } from "lucide-react";
import InfoPerfil from "../InfoPerfil";

export default function PerfilPage() {
  

  const sidebarItems = [
  { icon: BarChart3, label: "Nivel Sensores", active: false, route: "/nivel-sensores" },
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
          <PageHeader title="Perfil De Usuario" Icon={User} />
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <InfoPerfil></InfoPerfil>
          </div>
        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
