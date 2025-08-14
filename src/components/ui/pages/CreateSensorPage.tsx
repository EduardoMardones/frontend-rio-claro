import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Sidebar from "@/components/ui/Sidebar";
import { Activity, UserCheck,User, BarChart3, Database, MapPin, } from "lucide-react";
import CreateSensorForm from "../CreateSensorForm";

export default function CreateSensorPage() {
  

  const sidebarItems = [
    { icon: BarChart3, label: "Nivel Sensores", active: false },
    { icon: Database, label: "Registro Histórico", active: false },
    { icon: User, label: "Registro Usuarios", active: false },
    { icon: Activity, label: "Registro Estaciones", active: false },
    { icon: UserCheck, label: "Crear Usuario", active: false },
    { icon: MapPin, label: "Crear Estación", active: true },
  ];

  return (
    <div className="min-h-screen bg-[#f1f7fd]">
      <Header />
      <div className="flex">
        <div className="flex-1 p-6">
          <PageHeader title="Creación de Usuario" Icon={MapPin} />
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <CreateSensorForm></CreateSensorForm>
          </div>
        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
