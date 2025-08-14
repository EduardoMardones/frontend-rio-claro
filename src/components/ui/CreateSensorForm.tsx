// src/components/CreateAccountForm.tsx
import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin } from "lucide-react";

export default function CreateSensorForm() {
  return (
    <div className="max-w-2xl mx-auto py-12">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        {/* Form Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-8 h-8 bg-[#23306a] rounded-full flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-[#23306a]">Crear Estación</h2>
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
              <Label htmlFor="modelo" className="text-sm text-gray-600">
                Modelo
              </Label>
              <Input
                id="modelo"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="latitud" className="text-sm text-gray-600">
                Latitud
              </Label>
              <Input
                id="latitud"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="longitud" className="text-sm text-gray-600">
                Longitud
              </Label>
              <Input
                id="longitud"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Third Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="ultimo-monitoreo" className="text-sm text-gray-600">
                Último Monitoreo
              </Label>
              <Input
                id="ultimo-monitoreo"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="proximo-monitoreo" className="text-sm text-gray-600">
                Próximo Monitoreo
              </Label>
              <Input
                id="proximo-monitoreo"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
          </div>

          {/* Fourth Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="encargado" className="text-sm text-gray-600">
                Encargado
              </Label>
              <Input
                id="encargado"
                type="text"
                className="border-[#d1d1d1] focus:border-[#3163c4] focus:ring-[#3163c4]"
              />
            </div>
            <div></div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end pt-4">
            <Button
              type="submit"
              className="bg-[#3163c4] hover:bg-[#2a467e] text-white px-8 py-2 rounded-lg cursor-pointer"
            >
              Crear Estación
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
