import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from '../components/layout/Layout'
import Home from '../pages/Home'

// Inner pages are code-split; the home page ships in the main bundle.
const About = lazy(() => import('../pages/About'))
const Services = lazy(() => import('../pages/Services'))
const Industries = lazy(() => import('../pages/Industries'))
const Employers = lazy(() => import('../pages/Employers'))
const Candidates = lazy(() => import('../pages/Candidates'))
const Contact = lazy(() => import('../pages/Contact'))
const Privacy = lazy(() => import('../pages/Privacy'))
const Faqs = lazy(() => import('../pages/Faqs'))
const NotFound = lazy(() => import('../pages/NotFound'))

function PageFallback() {
  return <div className="min-h-[60vh]" aria-busy="true" />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {[
          ['about', About],
          ['services', Services],
          ['industries', Industries],
          ['employers', Employers],
          ['candidates', Candidates],
          ['contact', Contact],
          ['privacy', Privacy],
          ['faqs', Faqs],
          ['*', NotFound],
        ].map(([path, Page]) => (
          <Route
            key={path}
            path={path}
            element={
              <Suspense fallback={<PageFallback />}>
                <Page />
              </Suspense>
            }
          />
        ))}
      </Route>
    </Routes>
  )
}
