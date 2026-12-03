import type { RouteObject } from 'react-router-dom'
import { App } from './App'
import { Home } from '../sections/home/Home'
import { Projects } from '../pages/Projects'
import { ProjectCaseStudy, NotFound, PendingPage } from '../pages/ProjectCaseStudy'

export const routes: RouteObject[] = [{ element: <App />, children: [
  { path: '/', element: <Home /> },
  { path: '/projects', element: <Projects /> },
  { path: '/projects/:slug', element: <ProjectCaseStudy /> },
  { path: '/about', element: <PendingPage title="About" /> },
  { path: '/contact', element: <PendingPage title="Contact" /> },
  { path: '*', element: <NotFound /> },
] }]
