import { Checkbox } from "@/components/ui/checkbox";

interface TableRow {
  id: number;
  fecha: string;
  hora: string;
  sensor: number;
  peligro: string;
  nivel: number;
  balance: number;
  ubicacion: string;
}

interface DataTableProps {
  data: TableRow[];
}

export default function DataTable({ data }: DataTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
            <tr className="border-b border-[#e9edf5] text-center">
            <th className="py-3 px-4 align-middle"><Checkbox /></th>
            <th className="py-3 px-4 align-middle">#</th>
            <th className="py-3 px-4 align-middle">FECHA</th>
            <th className="py-3 px-4 align-middle">HORA</th>
            <th className="py-3 px-4 align-middle">ID SENSOR</th>
            <th className="py-3 px-4 align-middle">NIVEL DE PELIGRO</th>
            <th className="py-3 px-4 align-middle">NIVEL CM</th>
            <th className="py-3 px-4 align-middle">BALANCE</th>
            <th className="py-3 px-4 align-middle">UBICACIÓN</th>
            </tr>
        </thead>
        <tbody>
            {data.map(row => (
            <tr key={row.id} className="border-b hover:bg-[#f9fafc] text-center">
                <td className="py-3 px-4 align-middle"><Checkbox /></td>
                <td className="py-3 px-4 align-middle">{row.id}</td>
                <td className="py-3 px-4 align-middle">{row.fecha}</td>
                <td className="py-3 px-4 align-middle">{row.hora}</td>
                <td className="py-3 px-4 align-middle">{row.sensor}</td>
                <td className="py-3 px-4 align-middle">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    row.peligro === "Normal" ? "bg-[#4f5aed] text-white" : "bg-[#14804a] text-white"
                }`}>
                    {row.peligro}
                </span>
                </td>
                <td className="py-3 px-4 align-middle">
                <div>{row.nivel}</div>
                <div className="text-xs text-[#868fa0]">cm</div>
                </td>
                <td className="py-3 px-4 align-middle">
                <span className={`font-medium ${row.balance > 0 ? "text-[#14804a]" : "text-[#d12953]"}`}>
                    {row.balance > 0 ? "+" : ""}{row.balance}
                </span>
                <div className="text-xs text-[#868fa0]">cm</div>
                </td>
                <td className="py-3 px-4 align-middle">
                <div>{row.ubicacion.split(" ")[0]}</div>
                <div className="text-xs text-[#868fa0]">{row.ubicacion.split(" ")[1]}</div>
                </td>
            </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
