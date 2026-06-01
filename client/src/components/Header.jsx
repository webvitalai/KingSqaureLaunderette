import React from "react";
import { Container, Image } from "react-bootstrap";
import { Link, NavLink } from "react-router-dom";
import { Clock, Phone, Menu } from "lucide-react";

export default function Header() {
  const closeNavbar = () => {
    const navbar = document.getElementById("royalMenu");

    if (navbar && navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  return (
    <>
      <header className="rd-header">
        <div className="rd-topbar">
          <Container>
            <div className="rd-topbar-inner">
              <span>
                <Clock size={15} />
                Mon - Sat: 8:00 AM - 7:00 PM
              </span>

              <a href="tel:+442078334984">
                <Phone size={15} />
                +44 7908 915 437
              </a>
            </div>
          </Container>
        </div>

        <nav className="navbar navbar-expand-lg rd-navbar">
          <Container>
            <Link className="rd-brand" to="/" onClick={closeNavbar}>
              <div className="rd-logo">
                <Image
                  src="/Images/Logo.webp"
                  alt="King Square Launderette"
                  fluid
                />
              </div>

              <span className="rd-brand-text">
                <strong>King Square Launderette</strong>
                <small>Premium Garment Care</small>
              </span>
            </Link>

            <button
              className="navbar-toggler rd-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#royalMenu"
              aria-controls="royalMenu"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <Menu size={24} />
            </button>

            <div className="collapse navbar-collapse rd-collapse" id="royalMenu">
              <ul className="navbar-nav ms-auto rd-menu">
                <li>
                  <NavLink className="nav-link" to="/" onClick={closeNavbar}>
                    Home
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/about" onClick={closeNavbar}>
                    About
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/services" onClick={closeNavbar}>
                    Services
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/gallery" onClick={closeNavbar}>
                    Gallery
                  </NavLink>
                </li>

                <li>
                  <NavLink className="nav-link" to="/contact" onClick={closeNavbar}>
                    Contact
                  </NavLink>
                </li>
              </ul>

              <Link to="/contact" className="rd-header-btn" onClick={closeNavbar}>
                Book Collection
              </Link>
            </div>
          </Container>
        </nav>
      </header>

      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800;900&display=swap");

        * {
          font-family: "Outfit", sans-serif;
        }

        a,
        a:hover,
        a:focus,
        a:active,
        .rd-brand,
        .rd-brand:hover,
        .rd-brand:focus,
        .rd-brand:active,
        .rd-header-btn,
        .rd-header-btn:hover,
        .rd-header-btn:focus,
        .rd-header-btn:active,
        .rd-menu .nav-link,
        .rd-menu .nav-link:hover,
        .rd-menu .nav-link:focus,
        .rd-menu .nav-link:active,
        .rd-menu .nav-link.active {
          text-decoration: none !important;
        }

        .rd-header {
          position: sticky;
          top: 0;
          z-index: 9999;
          background: linear-gradient(
            135deg,
            #f9fcff 0%,
            #eef8ff 25%,
            #dff4ff 55%,
            #caeeff 100%
          );
          border-bottom: 1px solid rgba(122, 198, 255, 0.18);
          box-shadow: 0 10px 40px rgba(95, 175, 230, 0.12);
        }

        .rd-topbar {
          padding: 8px 0;
          background: linear-gradient(
            90deg,
            rgba(225,245,255,.9),
            rgba(241,250,255,.9)
          );
          border-bottom: 1px solid rgba(124, 190, 235, 0.15);
        }

        .rd-topbar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #4c6f86;
          font-size: 13px;
          font-weight: 700;
          gap: 15px;
        }

        .rd-topbar-inner span,
        .rd-topbar-inner a {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #4c6f86;
          white-space: nowrap;
        }

        .rd-navbar {
          padding: 8px 0;
        }

        .rd-brand {
          display: flex;
          align-items: center;
          gap: 14px;
          min-width: 0;
          max-width: 58%;
        }

        .rd-brand-text {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .rd-logo {
          width: 92px;
          height: 92px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          flex-shrink: 0;
        }

        .rd-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transform: scale(1.12);
        }

        .rd-brand strong {
          display: block;
          font-family: Georgia, serif;
          font-style: italic;
          font-size: clamp(20px, 2.3vw, 30px);
          font-weight: 900;
          color: #31556c;
          line-height: 1.05;
          letter-spacing: -0.7px;
          border: none !important;
          white-space: normal;
        }

        .rd-brand small {
          margin-top: 5px;
          color: #79a8c3;
          font-size: 11px;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          font-weight: 800;
          white-space: nowrap;
        }

        .rd-collapse {
          align-items: center;
        }

        .rd-menu {
          gap: 20px;
          align-items: center;
        }

        .rd-menu .nav-link {
          position: relative;
          color: #4b6e83 !important;
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          padding: 8px 0 !important;
          transition: 0.3s ease;
          white-space: nowrap;
        }

        .rd-menu .nav-link:hover,
        .rd-menu .nav-link.active {
          color: #2d8ec7 !important;
          transform: translateY(-2px);
        }

        .rd-menu .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 1px;
          width: 0;
          height: 2px;
          border-radius: 99px;
          background: #2ea8e6;
          transition: 0.3s ease;
        }

        .rd-menu .nav-link:hover::after,
        .rd-menu .nav-link.active::after {
          width: 100%;
        }

        .rd-header-btn {
          margin-left: 22px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 13px 22px;
          border-radius: 999px;
          color: #ffffff !important;
          font-weight: 900;
          white-space: nowrap;
          background: linear-gradient(135deg, #6fd6ff, #2ea8e6);
          box-shadow: 0 16px 35px rgba(63, 179, 237, 0.3);
          transition: 0.35s ease;
        }

        .rd-header-btn:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(63, 179, 237, 0.38);
        }

        .rd-toggler {
          border: 0 !important;
          width: 46px;
          height: 46px;
          border-radius: 15px !important;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #ffffff, #dff4ff) !important;
          color: #2e7ba8 !important;
          box-shadow: 0 10px 25px rgba(0,0,0,.08) !important;
          flex-shrink: 0;
        }

        .navbar-toggler:focus {
          box-shadow: none !important;
        }

        @media(max-width: 1199px) {
          .rd-brand {
            max-width: 50%;
          }

          .rd-logo {
            width: 82px;
            height: 82px;
          }

          .rd-menu {
            gap: 14px;
          }

          .rd-header-btn {
            margin-left: 16px;
            padding: 12px 18px;
          }
        }

        @media(max-width: 991px) {
          .rd-navbar {
            padding: 10px 0;
          }

          .rd-brand {
            max-width: calc(100% - 58px);
          }

          .rd-logo {
            width: 78px;
            height: 78px;
          }

          .rd-brand strong {
            font-size: 25px;
          }

          .rd-collapse {
            margin-top: 14px;
            padding: 18px;
            border-radius: 24px;
            background: rgba(255,255,255,.72);
            border: 1px solid rgba(126,217,255,.24);
            box-shadow: 0 18px 45px rgba(46,168,230,.12);
            backdrop-filter: blur(16px);
          }

          .rd-menu {
            gap: 4px;
            align-items: stretch;
          }

          .rd-menu li {
            width: 100%;
          }

          .rd-menu .nav-link {
            width: 100%;
            padding: 13px 14px !important;
            border-radius: 15px;
          }

          .rd-menu .nav-link:hover,
          .rd-menu .nav-link.active {
            background: linear-gradient(135deg, #eaf8ff, #ffffff);
            transform: none;
          }

          .rd-menu .nav-link::after {
            display: none;
          }

          .rd-header-btn {
            width: 100%;
            margin-left: 0;
            margin-top: 14px;
            padding: 14px 20px;
          }
        }

        @media(max-width: 575px) {
          .rd-topbar {
            display: none;
          }

          .rd-brand {
            gap: 10px;
            max-width: calc(100% - 54px);
          }

          .rd-logo {
            width: 64px;
            height: 64px;
          }

          .rd-logo img {
            transform: scale(1.08);
          }

          .rd-brand strong {
            font-size: 18px;
            line-height: 1.05;
            letter-spacing: -0.3px;
          }

          .rd-brand small {
            font-size: 8px;
            letter-spacing: 1px;
            margin-top: 4px;
          }

          .rd-toggler {
            width: 42px;
            height: 42px;
            border-radius: 13px !important;
          }

          .rd-collapse {
            padding: 14px;
            border-radius: 20px;
          }
        }

        @media(max-width: 390px) {
          .rd-logo {
            width: 56px;
            height: 56px;
          }

          .rd-brand strong {
            font-size: 15.5px;
          }

          .rd-brand small {
            font-size: 7.5px;
            letter-spacing: .7px;
          }

          .rd-toggler {
            width: 40px;
            height: 40px;
          }
        }
      `}</style>
    </>
  );
}