import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WaterLevelDashboard from './components/ui/pages/WaterLevelTable'
import UserDataTable from './components/ui/pages/UserDataTable'
import SensorDataTable from './components/ui/pages/SensorDataTable'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SensorDataTable />
  </StrictMode>,
)
