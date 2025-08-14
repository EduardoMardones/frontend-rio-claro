import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WaterLevelDashboard from './components/ui/pages/WaterLevelTable'
import UserDataTable from './components/ui/pages/UserDataTable'
import SensorDataTable from './components/ui/pages/SensorDataTable'
import HomeSensorDashboard from './components/ui/pages/HomeSensorDashboard'
import LoginPage from './components/ui/pages/LoginPage'
import CreateAccountPage from './components/ui/pages/CreateAccountPage'
import CreateSensorPage from './components/ui/pages/CreateSensorPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CreateSensorPage/>
  </StrictMode>,
)
