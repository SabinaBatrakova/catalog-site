import { Routes, Route } from 'react-router-dom'
import { Catalog } from '@/pages/Catalog'
import { TemplatePage } from '@/pages/TemplatePage'
import { Privacy } from '@/pages/Privacy'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Catalog />} />
      <Route path="/templates/:templateId" element={<TemplatePage />} />
      <Route path="/privacy" element={<Privacy />} />
    </Routes>
  )
}