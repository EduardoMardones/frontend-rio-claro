import type { LucideIcon } from "lucide-react";

interface PageHeaderProps {
  title: string;
  Icon: LucideIcon; // El icono se pasa como componente
}

export default function PageHeader({ title, Icon }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-r from-[#75b2ea] to-[#4f92e2] rounded-lg p-6 mb-6">
      <div className="flex items-center gap-3 text-white">
        <Icon className="w-8 h-8" />
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
    </div>
  );
}
