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
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#e9edf5]">
            <th className="py-3 px-4"><Checkbox /></th>
            <th className="py-3 px-4 text-sm">#</th>
            <th className="py-3 px-4 text-sm">FECHA</th>
            <th className="py-3 px-4 text-sm">HORA</th>
            <th className="py-3 px-4 text-sm">ID SENSOR</th>
            <th className="py-3 px-4 text-sm">NIVEL DE PELIGRO</th>
            <th className="py-3 px-4 text-sm">NIVEL CM</th>
            <th className="py-3 px-4 text-sm">BALANCE</th>
            <th className="py-3 px-4 text-sm">UBICACIÓN</th>
          </tr>
        </thead>
        <tbody>
          {data.map(row => (
            <tr key={row.id} className="border-b hover:bg-[#f9fafc]">
              <td className="py-3 px-4"><Checkbox /></td>
              <td className="py-3 px-4">{row.id}</td>
              <td className="py-3 px-4">{row.fecha}</td>
              <td className="py-3 px-4">{row.hora}</td>
              <td className="py-3 px-4">{row.sensor}</td>
              <td className="py-3 px-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  row.peligro === "Normal" ? "bg-[#4f5aed] text-white" : "bg-[#14804a] text-white"
                }`}>
                  {row.peligro}
                </span>
              </td>
              <td className="py-3 px-4">
                <div>{row.nivel}</div>
                <div className="text-xs text-[#868fa0]">cm</div>
              </td>
              <td className="py-3 px-4">
                <span className={`font-medium ${row.balance > 0 ? "text-[#14804a]" : "text-[#d12953]"}`}>
                  {row.balance > 0 ? "+" : ""}{row.balance}
                </span>
                <div className="text-xs text-[#868fa0]">cm</div>
              </td>
              <td className="py-3 px-4">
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
