import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí podrías validar credenciales
    navigate("/nivel-sensores"); // Cambia a HomeSensorDashboard
  };

  return (
    <div className="flex flex-col items-center justify-center px-6 py-12">
      {/* Welcome section */}
      <div className="flex items-center gap-3 mb-8">
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center"
          style={{ backgroundColor: "#3163c4" }}
        >
          <User className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-semibold" style={{ color: "#23306a" }}>
          Bienvenido!
        </h2>
      </div>

      {/* Login card */}
      <Card className="w-full max-w-md shadow-lg">
        <CardContent className="p-8">
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium" style={{ color: "#000000" }}>
                Email
              </Label>
              <Input id="email" type="email" className="w-full" style={{ borderColor: "#d1d1d1" }} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium" style={{ color: "#000000" }}>
                Contraseña
              </Label>
              <Input id="password" type="password" className="w-full" style={{ borderColor: "#d1d1d1" }} />
            </div>

            <Button
              type="submit"
              className="w-full text-white font-medium py-3 rounded-md cursor-pointer"
              style={{ backgroundColor: "#3163c4" }}
            >
              Iniciar Sesión
            </Button>

            <div className="text-center">
              <a href="#" className="text-sm underline hover:no-underline" style={{ color: "#807878" }}>
                Olvidaste tu contraseña
              </a>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
