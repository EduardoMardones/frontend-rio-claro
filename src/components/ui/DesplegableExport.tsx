import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useState } from "react";
import { CheckCircle } from "lucide-react";

interface ExportFilterProps {
  onClose: () => void; // para cerrar el DesplegableExport
}

export default function ExportFilter({ onClose }: ExportFilterProps) {
  const [format, setFormat] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  const handleConfirm = () => {
    console.log("Formato:", format);
    console.log("Fecha inicio:", startDate);
    console.log("Fecha término:", endDate);

    // Mostrar mensaje de éxito
    setShowDialog(true);

    // Después de 2 segundos, cerrar el diálogo y el sheet
    setTimeout(() => {
      setShowDialog(false);
      onClose(); // cerrar el DesplegableExport
    }, 2000);
  };

  return (
    <>
      {/* Formulario */}
      <Card className="max-w-md mx-auto p-4">
        <CardContent className="space-y-4">
          
          {/* Selección de formato */}
          <div>
            <label className="block text-sm font-medium mb-1">Formato</label>
            <Select onValueChange={setFormat}>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="Selecciona un formato" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="csv">CSV</SelectItem>
                <SelectItem value="excel">Excel</SelectItem>
                <SelectItem value="pdf">PDF</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Fecha de inicio */}
          <div>
            <label className="block text-sm font-medium mb-1">Fecha de inicio</label>
            <Input 
              type="date" 
              value={startDate} 
              onChange={(e) => setStartDate(e.target.value)} 
            />
          </div>

          {/* Fecha de término */}
          <div>
            <label className="block text-sm font-medium mb-1">Fecha de término</label>
            <Input 
              type="date" 
              value={endDate} 
              onChange={(e) => setEndDate(e.target.value)} 
            />
          </div>

          {/* Botón de confirmar */}
          <Button 
            className="w-full bg-[#3163c4] hover:bg-[#2a467e] cursor-pointer" 
            onClick={handleConfirm}
          >
            Confirmar
          </Button>
        </CardContent>
      </Card>

      {/* Dialog de confirmación */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="sm:max-w-md text-center p-6">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-center gap-2">
                <CheckCircle className="w-10 h-10 text-green-500" />
                Exportación realizada correctamente
              </DialogTitle>
            </DialogHeader>
      </DialogContent>
        </Dialog>

    </>
  );
}
