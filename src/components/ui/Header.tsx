import { Bell, User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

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
            <Bell className="w-7 h-7" />
            <span className="textsm font-medium">Alertas</span>
            <div className="bg-[#2a467e] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </div>
          </div>

          {/* Mi Cuenta con redirección */}
          <button
            onClick={() => navigate("/perfil")}
            className="flex items-center gap-2 text-[#2a467e] hover:text-[#1d2f5d]"
          >
            <User className="w-8 h-8" />
            <span className="text-m font-medium cursor-pointer">Mi Cuenta</span>
          </button>
        </div>
      </div>
    </header>
  );
}
