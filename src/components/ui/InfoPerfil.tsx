// src/components/ProfileInfo.tsx
import { User, Pencil } from "lucide-react";

export default function InfoPerfil() {
  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-[#23306a] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-[#23306a]">Mi Perfil</h2>
        </div>

        {/* Información del usuario */}
        <div className="space-y-6">
          {/* Nombre */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Nombre</p>
              <p className="text-base font-medium text-gray-800">Juan</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>

          {/* Apellido Paterno */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Apellido Paterno</p>
              <p className="text-base font-medium text-gray-800">Herrera</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>

          {/* Apellido Materno */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Apellido Materno</p>
              <p className="text-base font-medium text-gray-800">Rodríguez</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>

          {/* Email */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="text-base font-medium text-gray-800">juan.herrera@email.com</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>

          {/* Teléfono */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Teléfono</p>
              <p className="text-base font-medium text-gray-800">+56 9 1234 5678</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>

          {/* Rol */}
          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <p className="text-sm text-gray-500">Rol</p>
              <p className="text-base font-medium text-gray-800">Administrador</p>
            </div>
            <button className="text-[#3163c4] hover:text-[#23306a]">
              <Pencil className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
