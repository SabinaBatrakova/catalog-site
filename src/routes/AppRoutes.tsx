import { Routes, Route } from 'react-router-dom'
import { Catalog } from '@/pages/Catalog'
import { TemplatePage } from '@/pages/TemplatePage'
import { Privacy } from '@/pages/Privacy'

export function AppRoutes() {
  return (
    <Routes>
      {/* главная и политика: RU — без приставки, EN — /en, ME — /me */}
      <Route path="/" element={<Catalog />} />
      <Route path="/en" element={<Catalog />} />
      <Route path="/me" element={<Catalog />} />
      <Route path="/templates/:templateId" element={<TemplatePage />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/en/privacy" element={<Privacy />} />
      <Route path="/me/privacy" element={<Privacy />} />
    </Routes>
  )
}