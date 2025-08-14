import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function ExportFilter() {
  const [format, setFormat] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const handleConfirm = () => {
    console.log("Formato:", format);
    console.log("Fecha inicio:", startDate);
    console.log("Fecha término:", endDate);
    // Aquí iría la lógica de exportación
  };

  return (
    <Card className="max-w-md mx-auto p-4">
      <CardContent className="space-y-4">
        
        {/* Selección de formato */}
        <div>
          <label className="block text-sm font-medium mb-1">Formato</label>
          <Select onValueChange={setFormat} >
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
        <Button className="w-full bg-[#3163c4] hover:bg-[#2a467e] cursor-pointer" onClick={handleConfirm}>
          Confirmar
        </Button>
      </CardContent>
    </Card>
  );
}
