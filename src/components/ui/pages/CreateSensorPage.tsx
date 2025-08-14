import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Sidebar from "@/components/ui/Sidebar";
import { Bell, User, BarChart3, Database, MapPin, Activity } from "lucide-react";
import CreateSensorForm from "../CreateSensorForm";

export default function CreateSensorPage() {
  

  const sidebarItems = [
    { icon: Bell, label: "Registro Alertas", active: false },
    { icon: BarChart3, label: "Nivel Sensores", active: false },
    { icon: Database, label: "Registro Histórico", active: false },
    { icon: User, label: "Registro Usuarios", active: false },
    { icon: MapPin, label: "Registro Estaciones", active: true },
    { icon: Activity, label: "Estado Sensores", active: false },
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
