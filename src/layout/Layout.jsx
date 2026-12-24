import PropTypes from 'prop-types'

import { NavBar } from './components/NavBar'
import { Footer } from './components/Footer'
import ScrollToTop from '../components/ScrollToTop'

export const Layout = ({ children }) => (
  <div className="flex min-h-screen flex-col">
    <NavBar />
    <main className="flex-1">{children}</main>
    <ScrollToTop />
    <Footer />
  </div>
)

Layout.propTypes = {
  children: PropTypes.node
}
