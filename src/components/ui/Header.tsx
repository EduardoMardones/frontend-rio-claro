import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#ffffff] border-b border-[#e9edf5] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Municipality Logo */}
          <div className="w-12 h-12 bg-[#2a467e] rounded-lg flex items-center justify-center">
            <div className="text-white text-xs font-bold">MP</div>
          </div>

          {/* River Logo */}
          <div className="w-12 h-12 bg-[#171c26] rounded-full flex items-center justify-center">
            <div className="text-white text-lg">~</div>
          </div>

          <h1 className="text-[#2a467e] text-2xl font-semibold">
            Monitoreo Río Claro
          </h1>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-[#2a467e]">
            <Bell className="w-5 h-5" />
            <span className="text-sm font-medium">Alertas</span>
            <div className="bg-[#2a467e] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </div>
          </div>

          <div className="flex items-center gap-2 text-[#2a467e]">
            <User className="w-5 h-5" />
            <span className="text-sm font-medium">Mi Cuenta</span>
          </div>
        </div>
      </div>
    </header>
  );
}
