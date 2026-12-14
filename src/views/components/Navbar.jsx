
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand brand-name" to="/">
          ✿ EventSphere
          <small> WEDDINGS & EVENTS</small>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav mx-auto">
            {[
              ['Home', '/'],
              ['About', '/about'],
              ['Services', '/services'],
              ['Events', '/events'],              
              ['Gallery', '/gallery'],
              ['Contact', '/contact']
            ].map(([name, path]) => (
              <li className="nav-item" key={path}>
                <Link className="nav-link" to={path}>{name}</Link>
              </li>
            ))}
          </ul>

          <Link to="/contact" className="btn primary-btn">
            Plan Your Event →
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
