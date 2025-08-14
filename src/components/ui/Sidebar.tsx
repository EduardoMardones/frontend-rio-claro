import { useNavigate } from "react-router-dom";

interface SidebarItem {
  icon: React.ElementType;
  label: string;
  active: boolean;
  route: string; // Nueva propiedad
}

interface SidebarProps {
  items: SidebarItem[];
}

export default function Sidebar({ items }: SidebarProps) {
  const navigate = useNavigate();

  return (
    <div className="w-35 bg-gradient-to-b from-[#75b2ea] to-[#2a467e] p-4 space-y-2">
      {items.map((item, index) => (
        <div
          key={index}
          onClick={() => navigate(item.route)} // Navegar a la ruta al click
          className={`flex flex-col items-center gap-2 p-4 rounded-lg cursor-pointer ${
            item.active ? "bg-white/20 text-white" : "text-white/80 hover:bg-white/10"
          }`}
        >
          <item.icon className="w-8 h-8" />
          <span className="text-sm font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
