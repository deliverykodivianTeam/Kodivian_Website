// src/components/Bottom.jsx
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaLinkedin,
  FaLocationArrow,
  FaPhone,
  FaEnvelope,
} from "react-icons/fa";
import under from "../assets/under.png";
import iso9001 from "../assets/ISO-9001-2015-Certification.png";
import iso27001 from "../assets/ISO-27001-certification.png";
const Belowbar = () => {
  const navigate = useNavigate();

  const handleScrollToHash = (e, targetPath, hashId) => {
    e.preventDefault();
    if (window.location.pathname !== targetPath) {
      navigate(`${targetPath}#${hashId}`);
      setTimeout(() => {
        const el = document.getElementById(hashId) || document.getElementById('moments-gallery');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 500);
    } else {
      navigate(`${targetPath}#${hashId}`);
      const el = document.getElementById(hashId) || document.getElementById('moments-gallery');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      // Dispatch hashchange so if we are already on the page, the useEffect or listener can catch it
      window.dispatchEvent(new Event('hashchange'));
    }
  };

  return (
    <div className="w-100 overflow-hidden">

      {/* INLINE CSS FIXES */}
      <style>
        {`
        .contact-list {
          display: flex !important;
          flex-direction: column !important;
          gap: 14px !important;
          margin-top: 20px;
        }

        .contact-item {
          display: flex !important;
          align-items: flex-start !important;
          gap: 14px !important;
          color: #ffffff !important;
        }

        .contact-item-icon {
          width: 22px;
          min-width: 22px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-top: 2px;
          color: #ffffff !important;
        }

        .contact-item-text {
          margin: 0 !important;
          color: #ffffff !important;
          font-size: 15px;
          line-height: 1.45;
        }

        @media (max-width: 768px) {
          .contact-item-text {
            font-size: 14px !important;
          }
        }

        .content-with-background {
          background-image: url(${under});
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          position: relative;
        }

        .content-with-background::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(0, 0, 0, 0.7);
          z-index: -1;
        }

        .text-custom-white-900 { color: #ffffff; }
        .text-custom-white-300 { color: #d1d5db; }
        .btn-custom-purple {
          background-color: #8b5cf6;
          border-color: #8b5cf6;
          color: #fff;
        }
        `}
      </style>

      {/* MAIN FOOTER */}
      <div className="container-fluid py-3 px-4 text-white content-with-background position-relative">
        <div className="row justify-content-between align-items-start">

          {/* LEFT SIDE */}
          <div className="col-12 col-lg-4 mb-4 mb-lg-0">

            <h3 className="fs-4 text-custom-white-900 fw-bold mb-3">
              Design better and spend less time <br /> without restricting tools creative freedom.
            </h3>

            <div className="d-flex flex-column flex-sm-row mb-3">
              {/* <input
                type="email"
                placeholder="Enter your email"
                className="form-control bg-light text-dark rounded py-2 px-3 fs-6 w-100 mb-2 mb-sm-0 me-sm-2"
              />
              <button className="btn btn-custom-purple fw-semibold py-2 px-4 rounded fs-6">
                Send
              </button> */}
            </div>

            {/* SOCIAL ICONS */}
            <div className="d-flex gap-3 mb-3">
              <Link to="https://www.linkedin.com/company/kodivian-technologies/posts/?feedView=all" className="btn btn-sm btn-outline-light">
                <FaLinkedin className="fs-5" />
              </Link>
              <Link to="https://x.com/i/flow/login?redirect_after_login=%2Fkodivian_tech" className="btn btn-sm btn-outline-light">
                <FaTwitter className="fs-5" />
              </Link>
              <Link to="https://www.instagram.com/kodivian_tech/" className="btn btn-sm btn-outline-light">
                <FaInstagram className="fs-5" />
              </Link>
              <Link to="https://www.facebook.com/p/Kodivian-Technology-100075879827039" className="btn btn-sm btn-outline-light">
                <FaFacebook className="fs-5" />
              </Link>
            </div>

            {/* CONTACT INFO LIST */}
            <div className="contact-list">
              <div className="contact-item">
                <div className="contact-item-icon">
                  <FaLocationArrow className="fs-5" />
                </div>
                <p className="contact-item-text">
                  Meenakshi Towers, No.13 Rajamannar St, T Nagar, Chennai, 600017
                </p>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <FaPhone className="fs-5" />
                </div>
                <p className="contact-item-text">
                  +91 8870435343
                </p>
              </div>

              <div className="contact-item">
                <div className="contact-item-icon">
                  <FaEnvelope className="fs-5" />
                </div>
                <p className="contact-item-text">
                  vijaysabari.m@kodivian.com
                </p>
              </div>
            </div>


          </div>

          {/* RIGHT SIDE — MENUS */}
          <div className="col-12 col-lg-8 mt-4 mt-lg-0 d-flex flex-wrap gap-2 gap-lg-0">

            <div className="col-6 col-sm-4 col-lg mb-4">
              <h5 className="text-custom-white-900 fw-bold mb-3">OVERALL</h5>
              <a href="/" className="text-custom-white-300 d-block">Home</a>
              <a href="/about" className="text-custom-white-300 d-block">About</a>
              <a href="/product" className="text-custom-white-300 d-block">Product</a>
              <a href="/services" className="text-custom-white-300 d-block">Services</a>
              <a href="/contact" className="text-custom-white-300 d-block">Contact</a>
              <a href="/blog" className="text-custom-white-300 d-block">Blog</a>
            </div>

            <div className="col-6 col-sm-4 col-lg mb-4">
              <h5 className="text-custom-white-900 fw-bold mb-3">PRODUCT</h5>
              <a href="/scanify" className="text-custom-white-300 d-block">Scanify AI (AP/AR)</a>
              <a href="/rfq-to-po" className="text-custom-white-300 d-block">Scanify AI (RFQ to PO)</a>
              <a href="/processbuilder" className="text-custom-white-300 d-block">Low-Code / No-Code Platform</a>
            </div>

            <div className="col-6 col-sm-4 col-lg mb-4">
              <h5 className="text-custom-white-900 fw-bold mb-3">SERVICES</h5>
              <a className="text-custom-white-300 d-block" href="/services#core-solutions">AP / AR Automation</a>
              <a className="text-custom-white-300 d-block" href="/services#core-solutions">RFQ to PO Procurement</a>
              <a className="text-custom-white-300 d-block" href="/services#core-solutions">Low-Code Process Automation</a>
            </div>

            <div className="col-6 col-sm-4 col-lg mb-4">
              <h5 className="text-custom-white-900 fw-bold mb-3">CLIENT / PARTNER</h5>
              <a href="/#our-cliented" onClick={(e) => handleScrollToHash(e, '/', 'our-cliented')} className="text-custom-white-300 d-block">Clients</a>
              <a href="/blog#partnership-gallery" onClick={(e) => handleScrollToHash(e, '/blog', 'partnership-gallery')} className="text-custom-white-300 d-block">Partner</a>
            </div>

            <div className="col-6 col-sm-4 col-lg mb-4">
              <h5 className="text-custom-white-900 fw-bold mb-3">CAREER</h5>
              <a href="/contact#contact-form" onClick={(e) => handleScrollToHash(e, '/contact', 'contact-form')} className="text-custom-white-300 d-block">Job Opportunity</a>
              <a href="/contact#contact-form" onClick={(e) => handleScrollToHash(e, '/contact', 'contact-form')} className="text-custom-white-300 d-block">Partnership Enroll</a>
            </div>

            {/* Certifications (ISO 9001 & ISO 27001) */}
            <div className="col-12 d-flex gap-4 mt-0 mb-2 justify-content-start justify-content-md-end align-items-center w-100 pe-md-5">
              <Link to="/certifications/iso-9001">
                <img
                  src={iso9001}
                  alt="ISO 9001"
                  className="img-fluid"
                  style={{ maxWidth: "125px", height: "auto" }}
                />
              </Link>

              <Link to="/certifications/iso-27001">
                <img
                  src={iso27001}
                  alt="ISO 27001"
                  className="img-fluid"
                  style={{ maxWidth: "125px", height: "auto" }}
                />
              </Link>
            </div>

          </div>

          <div className="w-100 fw-semibold text-white p-1 text-center small">
            Copyright © 2025 All Right Reserved & Designed By Kodivian Technologies
          </div>

        </div>
      </div>

    </div>
  );
};

export default Belowbar;
