import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Website Info */}
        <div>
          <h2 className="text-xl font-bold text-primary">TravelEase</h2>
          <p className="mt-2 text-sm">
            TravelEase is a modern vehicle booking and trip management platform
            that helps users explore, book, and manage vehicles effortlessly.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="link link-hover">Home</Link></li>
            <li><Link to="/vehicles" className="link link-hover">All Vehicles</Link></li>
            <li><Link to="/login" className="link link-hover">Login</Link></li>
            <li><Link to="/register" className="link link-hover">Register</Link></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold mb-3">Follow Us</h3>
          <div className="flex gap-4">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-circle btn-outline btn-sm"
            >
              f
            </a>

            {/* X (New Twitter logo text) */}
            <a
              href="https://x.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-circle btn-outline btn-sm"
            >
              X
            </a>

            {/* GitHub */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-circle btn-outline btn-sm"
            >
              GH
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm py-4 border-t border-base-300">
        © {new Date().getFullYear()} TravelEase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
