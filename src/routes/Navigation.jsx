import { Route, Routes } from 'react-router-dom'

import { Home } from '../home/pages/Home'

// Una sola página con secciones. Las rutas viejas (/projects, /contact) también cargan el inicio.
export const Navigation = () => (
  <Routes>
    <Route path="/*" element={<Home />} />
  </Routes>
)
