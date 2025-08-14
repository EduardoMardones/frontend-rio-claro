import Header from "@/components/ui/Header";
import PageHeader from "@/components/ui/PageHeader";
import Controls from "@/components/ui/Controls";
import UserTable from "@/components/ui/UserTable";
import Pagination from "@/components/ui/Pagination";
import Sidebar from "@/components/ui/Sidebar";
import { User, BarChart3, Database, MapPin, UserCheck, Activity } from "lucide-react";

export default function UserDataTable() {
  const users = [
  { id: 1, nombre: "Carlos", apellidoPat: "Jara", apellidoMat: "Morales", rol: "Administrador", email: "carlos@gmail.com", telefono: "943094385" },
  { id: 2, nombre: "Pablo", apellidoPat: "Paredes", apellidoMat: "Molina", rol: "Operador", email: "pablo@gmail.com", telefono: "943094385" },
  { id: 3, nombre: "María", apellidoPat: "Herrera", apellidoMat: "Carrasco", rol: "Operador", email: "maria@gmail.com", telefono: "943094385" },
  { id: 4, nombre: "Juan", apellidoPat: "Muñoz", apellidoMat: "Prieto", rol: "Operador", email: "juan@gmail.com", telefono: "943094385" },
  { id: 5, nombre: "Ana", apellidoPat: "Rojas", apellidoMat: "Vega", rol: "Operador", email: "ana@gmail.com", telefono: "912345678" },
  { id: 6, nombre: "Luis", apellidoPat: "Soto", apellidoMat: "Cruz", rol: "Administrador", email: "luis@gmail.com", telefono: "987654321" },
];

  const sidebarItems = [
  { icon: BarChart3, label: "Nivel Sensores", active: false, route: "/nivel-sensores" },
  { icon: Database, label: "Registro Histórico", active: false, route: "/registro-historico" },
  { icon: User, label: "Registro Usuarios", active: true, route: "/registro-usuarios" },
  { icon: Activity, label: "Registro Estaciones", active: false, route: "/registro-estaciones" },
  { icon: UserCheck, label: "Crear Usuario", active: false, route: "/crear-usuario" },
  { icon: MapPin, label: "Crear Estación", active: false, route: "/crear-estacion" },
];


  return (
    <div className="min-h-screen bg-[#f1f7fd]">
      <Header />
      <div className="flex">
        <div className="flex-1 p-6">
          <PageHeader title="Registro de Usuarios" Icon={User} />
          <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
            <Controls />
            <UserTable users={users} />
            <Pagination />
          </div>
        </div>
        <Sidebar items={sidebarItems} />
      </div>
    </div>
  );
}
