import { Outlet } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import TopBar from './TopBar'
import Header from './Header'
import Footer from './Footer'
import ScrollManager from '../common/ScrollManager'
import BackToTop from '../common/BackToTop'

export default function Layout() {
  return (
    <MotionConfig reducedMotion="user">
      <ScrollManager />
      <a
        href="#main"
        className="sr-only z-[60] rounded-md bg-navy px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to Content
      </a>
      <TopBar />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  )
}
