import Seo from '../components/common/Seo'
import Button from '../components/common/Button'
import BrandArcs from '../components/common/BrandArcs'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found" noindex />
      <section className="relative isolate overflow-hidden bg-mist py-28 sm:py-36">
        <BrandArcs className="absolute -bottom-40 -left-32 -z-10 w-[640px]" />
        <div className="container-site text-center">
          <p className="font-display text-sm font-semibold tracking-[0.18em] text-gold-700">ERROR 404</p>
          <h1 className="mt-4 text-4xl font-bold sm:text-5xl">This Page Could Not Be Found.</h1>
          <p className="mx-auto mt-5 max-w-md text-lg text-muted">The link may be outdated, or the page may have moved.</p>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Button to="/" variant="navy" arrow>
              Back to Home
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
