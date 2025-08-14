import { Checkbox } from "@/components/ui/checkbox";

interface SensorRow {
  id: number;
  nombre: string;
  modelo: string;
  encargado: string;
  latitud: string;
  longitud: string;
  ultMantenimiento: string;
}

interface SensorTableProps {
  data: SensorRow[];
}

export default function SensorTable({ data }: SensorTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-[#e9edf5] text-center">
            <th className="py-3 px-4 align-middle"><Checkbox /></th>
            <th className="py-3 px-4 align-middle">#</th>
            <th className="py-3 px-4 align-middle">NOMBRE</th>
            <th className="py-3 px-4 align-middle">MODELO</th>
            <th className="py-3 px-4 align-middle">ENCARGADO</th>
            <th className="py-3 px-4 align-middle">LATITUD</th>
            <th className="py-3 px-4 align-middle">LONGITUD</th>
            <th className="py-3 px-4 align-middle">ÚLTIMO MANTENIMIENTO</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={row.id} className="border-b hover:bg-[#f9fafc] text-center">
              <td className="py-3 px-4 align-middle"><Checkbox /></td>
              <td className="py-3 px-4 align-middle">{row.id}</td>
              <td className="py-3 px-4 align-middle">{row.nombre}</td>
              <td className="py-3 px-4 align-middle">{row.modelo}</td>
              <td className="py-3 px-4 align-middle">{row.encargado}</td>
              <td className="py-3 px-4 align-middle">{row.latitud}</td>
              <td className="py-3 px-4 align-middle">{row.longitud}</td>
              <td className="py-3 px-4 align-middle">{row.ultMantenimiento}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
