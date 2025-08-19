// src/components/CreateAccountForm.tsx
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CreateAccountForm() {
  return (
    <div className="max-w-3xl mx-auto py-12">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {/* Form Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-[#23306a] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-[#23306a]">Crear Usuario</h2>
        </div>

        {/* Form */}
        <form className="space-y-6">
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="nombre" className="text-sm text-gray-600">
                Nombre
              </Label>
              <Input
                id="nombre"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="apellidos" className="text-sm text-gray-600">
                Apellidos
              </Label>
              <Input
                id="apellidos"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm text-gray-600">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="telefono" className="text-sm text-gray-600">
                Teléfono
              </Label>
              <Input
                id="telefono"
                type="tel"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Third Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="contrasena" className="text-sm text-gray-600">
                Contraseña
              </Label>
              <Input
                id="contrasena"
                type="password"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="repetir-contrasena" className="text-sm text-gray-600">
                Repetir Contraseña
              </Label>
              <Input
                id="repetir-contrasena"
                type="password"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Fourth Row (Rol en séptimo lugar) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="rol" className="text-sm text-gray-600">
                Rol
              </Label>
              <select
                id="rol"
                className="w-full border border-[#d1d1d1] rounded-md px-3 py-2 focus:border-[#3163c4] focus:ring-[#3163c4]"
              >
                <option value="administrador">Administrador</option>
                <option value="operador">Operador</option>
              </select>
            </div>
            <div></div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-[#3163c4] hover:bg-[#2a467e] text-white px-8 py-2 rounded-lg cursor-pointer"
            >
              Crear cuenta
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
