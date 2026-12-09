 import { useState } from 'react'
import Layout from './components/Layout'
import CoursPage from './components/CoursPage'
import EtudiantsPage from './pages/EtudiantsPage'

export default function App() {
  const [onglet, setOnglet] = useState('cours')

  return (
    <Layout onglet={onglet} onChangerOnglet={setOnglet}>
      {onglet === 'cours' ? <CoursPage /> : <EtudiantsPage />}
    </Layout>
  )
}
