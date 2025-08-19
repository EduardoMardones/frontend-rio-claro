import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import './index.css'
import WaterLevelDashboard from './components/ui/pages/WaterLevelTable'
import UserDataTable from './components/ui/pages/UserDataTable'
import SensorDataTable from './components/ui/pages/SensorDataTable'
import HomeSensorDashboard from './components/ui/pages/HomeSensorDashboard'
import LoginPage from './components/ui/pages/LoginPage'
import CreateAccountPage from './components/ui/pages/CreateAccountPage'
import CreateSensorPage from './components/ui/pages/CreateSensorPage'
import PerfilPage from './components/ui/pages/PerfilPage';

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/nivel-sensores" element={<HomeSensorDashboard />} />
      <Route path="/registro-usuarios" element={<UserDataTable />} />
      <Route path="/crear-usuario" element={<CreateAccountPage />} />
      <Route path="/registro-historico" element={<WaterLevelDashboard />} />
      <Route path="/crear-estacion" element={<CreateSensorPage />} />          
      <Route path="/registro-estaciones" element={<SensorDataTable />} />
      <Route path="/perfil" element={<PerfilPage />} />   
    </Routes>
  </BrowserRouter>
);