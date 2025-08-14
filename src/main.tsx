import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import WaterLevelDashboard from './components/ui/pages/WaterLevelTable'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <WaterLevelDashboard />
  </StrictMode>,
)
