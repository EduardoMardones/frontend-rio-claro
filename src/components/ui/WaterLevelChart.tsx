import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend } from "recharts"

const data = [
  { time: "08:00", historico: 100, actual: 95, peligro: 200 },
  { time: "08:15", historico: 85, actual: 80, peligro: 200 },
  { time: "08:30", historico: 110, actual: 105, peligro: 200 },
  { time: "08:45", historico: 95, actual: 85, peligro: 200 },
  { time: "09:00", historico: 120, actual: 115, peligro: 200 },
  { time: "09:15", historico: 90, actual: 85, peligro: 200 },
]

interface WaterLevelChartProps {
  sensorId: string
}

export function WaterLevelChart({ sensorId }: WaterLevelChartProps) {
  return (
    <div className="bg-white p-6 rounded-lg border border-[#e9eef4]">
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e9eef4" />
            <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#666" }} />
            <YAxis
              domain={[0, 320]}
              ticks={[0, 40, 80, 120, 160, 200, 240, 280, 320]}
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#666" }}
              label={{
                value: "Altura cm",
                angle: -90,
                position: "insideLeft",
                style: { textAnchor: "middle", fontSize: 12, fill: "#666" },
              }}
            />
            <Legend wrapperStyle={{ paddingTop: "20px", fontSize: "12px" }} iconType="line" />
            <Line
              type="monotone"
              dataKey="historico"
              stroke="#00b6cb"
              strokeWidth={2}
              dot={false}
              name="Nivel Histórico"
            />
            <Line type="monotone" dataKey="actual" stroke="#3163c4" strokeWidth={2} dot={false} name="Nivel Actual" />
            <Line
              type="monotone"
              dataKey="peligro"
              stroke="#c7417b"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Nivel de Peligro"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="text-right text-xs text-gray-500 mt-2">Hora</div>
    </div>
  )
}
