import { Header } from '@frontend/components/layout/Header'
import { Footer } from '@frontend/components/layout/Footer'
import { CartDrawer } from '@frontend/components/cart/CartDrawer'
import { CartToast } from '@frontend/components/cart/CartToast'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <CartDrawer />
      <CartToast />
    </>
  )
}
