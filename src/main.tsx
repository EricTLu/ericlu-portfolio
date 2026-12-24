import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/geist'
import './styles/index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { routes } from './app/routes'
const router = createBrowserRouter(routes, { basename: import.meta.env.BASE_URL })
import { ThemeProvider } from './app/theme/ThemeProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode><ThemeProvider><RouterProvider router={router} /></ThemeProvider></StrictMode>,
)

if (import.meta.env.DEV && new URLSearchParams(location.search).has('audit')) {
  void import('./audit-browser').then(module => module.auditBrowser())
}
