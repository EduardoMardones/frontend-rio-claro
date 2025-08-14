import { Database } from "lucide-react";

export default function PageHeader() {
  return (
    <div className="bg-gradient-to-r from-[#75b2ea] to-[#4f92e2] rounded-lg p-6 mb-6">
      <div className="flex items-center gap-3 text-white">
        <Database className="w-8 h-8" />
        <h2 className="text-2xl font-semibold">
          Registro Histórico del Nivel del Agua
        </h2>
      </div>
    </div>
  );
}
