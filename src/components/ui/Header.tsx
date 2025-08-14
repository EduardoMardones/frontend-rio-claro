import { Bell, User } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-[#ffffff] border-b border-[#e9edf5] px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">

          {/* River Logo */}
          <div className="w-12 h-12 bg-[#23306a] rounded-full flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <div className="w-6 h-6 bg-[#23306a] rounded-full relative">
                    <div className="absolute inset-1 bg-white rounded-full"></div>
                  </div>
                </div>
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
