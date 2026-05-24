import { Link } from 'react-router-dom'
import logo from '../Images/logo.png'
export default function Footer() {
  return (
    <footer className="bg-scoop-dark text-gray-300 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          {/* Logo */}
          <div className="flex items-center justify-center sm:justify-start">
            <div className="w-28 h-28 rounded-full   flex items-center justify-center bg-scoop-gray">
              <div className="text-center">
                <img src={logo} alt="" />
              </div>
            </div>
          </div>

          {/* How to Order */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm tracking-wide">How to Order</h3>
            <ul className="space-y-1.5 text-sm text-gray-400">
              <li><Link to="/menu" className="hover:text-white transition-colors">View menu</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Location</Link></li>
            </ul>

            <h3 className="text-white font-bold mt-6 mb-3 text-sm tracking-wide">About Our Website</h3>
            <ul className="space-y-1.5 text-sm text-gray-400">
              <li><span className="hover:text-white transition-colors cursor-pointer">Accessibility</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Notice</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Terms &amp; Conditions</span></li>
            </ul>
          </div>

          {/* Offer */}
          <div>
            <h3 className="text-white font-bold mb-3 text-sm tracking-wide">Offer</h3>
            <ul className="space-y-1.5 text-sm text-gray-400">
              <li><span className="hover:text-white transition-colors cursor-pointer">All Offers</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Gift Cards</span></li>
            </ul>

            <h3 className="text-white font-bold mt-6 mb-3 text-sm tracking-wide">About us</h3>
            <ul className="space-y-1.5 text-sm text-gray-400">
              <li><Link to="/about" className="hover:text-white transition-colors">About Scoop Bar</Link></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Careers</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Corporate</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Information</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Franchising</span></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Scoop Bar. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
