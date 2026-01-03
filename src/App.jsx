import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { PlanningProvider } from './context/PlanningContext'
import PlanningHomePage from './pages/PlanningHomePage'
import PreferencesInputPage from './pages/PreferencesInputPage'
import PlansComparisonPage from './pages/PlansComparisonPage'
import TripDetailPage from './pages/TripDetailPage'
import MyTripsPage from './pages/MyTripsPage'

function App() {
  return (
    <PlanningProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PlanningHomePage />} />
          <Route path="/planning" element={<PlanningHomePage />} />
          <Route path="/planning/preferences" element={<PreferencesInputPage />} />
          <Route path="/planning/plans" element={<PlansComparisonPage />} />
          <Route path="/planning/trip-detail/:planId" element={<TripDetailPage />} />
          <Route path="/planning/my-trips" element={<MyTripsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PlanningProvider>
  )
}

export default App

