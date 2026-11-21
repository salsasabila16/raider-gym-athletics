import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { MainLayout } from './layouts/MainLayout'
import { Contact } from './pages/Contact'
import { Facilities } from './pages/Facilities'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { Peta } from './pages/Peta'
import { TentangKami } from './pages/TentangKami'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="facilities" element={<Facilities />} />
          <Route path="contact" element={<Contact />} />
          <Route path="peta" element={<Peta />} />
          <Route path="tentang-kami" element={<TentangKami />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
