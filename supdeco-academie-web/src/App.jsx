import { Route, Routes } from 'react-router'
import RequireRole from './auth/RequireRole'
import CoursPage from './components/CoursPage'
import Layout from './components/Layout'
import AccesRefusePage from './pages/AccesRefusePage'
import AccueilPage from './pages/AccueilPage'
import EtudiantDetailPage from './pages/EtudiantDetailPage'
import EtudiantsPage from './pages/EtudiantsPage'
import IntrouvablePage from './pages/IntrouvablePage'
import LoginPage from './pages/LoginPage'
import MonRelevePage from './pages/MonRelevePage'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<RequireRole />}>
        <Route element={<Layout />}>
          <Route index element={<AccueilPage />} />
          <Route path="cours" element={<CoursPage />} />
          <Route element={<RequireRole roles={['ADMIN', 'ENSEIGNANT']} />}>
            <Route path="etudiants" element={<EtudiantsPage />} />
            <Route path="etudiants/:id" element={<EtudiantDetailPage />} />
          </Route>
          <Route element={<RequireRole roles={['ETUDIANT']} />}>
            <Route path="mon-releve" element={<MonRelevePage />} />
          </Route>
          <Route path="403" element={<AccesRefusePage />} />
        </Route>
      </Route>
      <Route path="*" element={<IntrouvablePage />} />
    </Routes>
  )
}
