import { useState } from "react";
import { Filter, Search, Download, Edit, Trash } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import ExportFilter from "./DesplegableExport";

export default function Controls() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Barra de controles */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="sm"
            className="border-[#d1d1d1] bg-transparent"
          >
            <Filter className="w-4 h-4 mr-2" />
          </Button>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-[#868fa0]" />
            <Input
              placeholder="Buscar..."
              className="pl-10 w-64 border-[#d1d1d1]"
            />
          </div>
        </div>

        {/* Botones de acciones y exportar */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="border-[#d1d1d1] bg-transparent"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="border-[#d1d1d1] bg-transparent text-red-500"
          >
            <Trash className="w-4 h-4" />
          </Button>
          <Button
            className="bg-[#14804a] hover:bg-[#14804a]/90 text-white"
            onClick={() => setOpen(true)}
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar
          </Button>
        </div>
      </div>

      {/* Sheet con el formulario de exportación */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="w-[400px]">
          <SheetHeader>
            <SheetTitle>Exportar datos</SheetTitle>
          </SheetHeader>
          <ExportFilter onClose={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </>
  );
}
