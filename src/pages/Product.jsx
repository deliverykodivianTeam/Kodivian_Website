import "../styles/Product.css";
import SampleImage from '../assets/scanify-3d-logo.png';
import processbuilder from '../assets/process_builder.png';
import rfqImage from '../assets/rfq-icon.png';
import DemoBookingPopup from '../components/DemoBookingPopup';
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Belowbar from '../components/Belowbar';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronLeft, faChevronRight, faCogs, faFileAlt, faChartLine, faRocket } from '@fortawesome/free-solid-svg-icons';
import { Container, Row, Col, Button, Card } from 'react-bootstrap'; // Import Bootstrap components

const Product = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isDemoPopupOpen, setIsDemoPopupOpen] = useState(false);
  const products = [
    {
      name: "Scanify AI – AP / AR Automation",
      badge: "Intelligent Document Processing",
      description: "AI-powered Intelligent Document Processing for accounts payable and receivable, including invoice extraction, validation, duplicate detection, PO–GRN–Invoice matching, and automated approval workflows.",
      image: SampleImage,
      link: "/scanify"
    },
    {
      name: "Scanify AI – RFQ to PO Automation",
      badge: "Procurement Lifecycle",
      description: "Streamlining the procurement lifecycle from Request for Quotation (RFQ) to Purchase Order (PO), helping organisations improve procurement efficiency, reduce manual intervention, and enhance process visibility.",
      image: rfqImage,
      link: "/rfq-to-po"
    },
    {
      name: "Kodivian Low-Code / No-Code Platform",
      badge: "Rapid Development",
      description: "A flexible application development and process automation platform that enables organisations to build, customise, and automate business applications and workflows with minimal coding.",
      image: processbuilder,
      link: "/processbuilder"
    },
  ];

  const handleOpenDemoPopup = () => {
    setIsDemoPopupOpen(true);
  };

  const handleCloseDemoPopup = () => {
    setIsDemoPopupOpen(false);
  };



  const nextSlide = () => {
    setSlideIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevSlide = () => {
    setSlideIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  const visibleProduct = products[slideIndex];

  return (
    <div>
      <Container fluid className="product-page p-0 mt-0 fade-up">
        {/* Hero Section */}
        <Row className="hero-section elevated bg-white py-2 mt-0 text-center">
          <Col lg={8} className="mx-auto mt-3">
            <p className="hero-subtitle mt-4 primary-text text-uppercase fw-bold">
              Explore Our Leading Solutions
            </p>
            <h1 className="hero-title secondary-text display-4 fw-bold mb-3">
              Empowering Businesses with Automation, Intelligence, Simplicity, and Speed
            </h1>
            <p className="hero-description tertiary-text lead mb-4">
              Discover an integrated suite of smart tools designed to modernize your business,
              cut down manual work, and accelerate digital transformation — all without complexity.
            </p>

            {/* Center the button */}
            <div className="d-flex justify-content-center">
              <Button
                variant="primary"
                size="lg"
                onClick={handleOpenDemoPopup}
                className="hero-button mb-5"
              >
                Request a Demo
              </Button>
            </div>
          </Col>

        </Row>

        {/* Product Showcase */}
        <section className="product-showcase-redesigned bg-white pt-0 pb-5" style={{ fontFamily: 'Roboto, sans-serif' }}>
          <Container fluid className="px-0">
            <div className="featured-solution-container position-relative">
              {visibleProduct && (
                <Card className="featured-product shadow border-0 rounded-4 overflow-hidden">
                  <Row className="g-0">
                    <Col md={6} className="d-flex align-items-center justify-content-center bg-light p-5">
                      <Card.Img
                        src={visibleProduct.image}
                        alt={visibleProduct.name}
                        className="img-fluid"
                        style={{ maxHeight: '220px', maxWidth: '75%', objectFit: 'contain' }}
                      />
                    </Col>
                    <Col md={6}>
                      <Card.Body className="p-5">
                        <Card.Title className="text-dark h2 fw-bold mb-3">{visibleProduct.name}</Card.Title>
                        <Card.Text className="text-muted mb-4" style={{ fontSize: '1.1rem' }}>
                          {visibleProduct.description}
                        </Card.Text>
                        <Link to={visibleProduct.link}>
                          <Button variant="primary" className="px-4 py-2 rounded-pill">
                            Learn More About Product ...
                          </Button>
                        </Link>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              )}

              {/* Left Arrow */}
              <Button
                className="carousel-button prev btn-light rounded-circle shadow-sm position-absolute top-50 start-0 translate-middle-y"
                onClick={prevSlide}
                style={{ width: '40px', height: '40px' }}
              >
                <FontAwesomeIcon icon={faChevronLeft} />
              </Button>

              {/* Right Arrow */}
              <Button
                className="carousel-button next btn-light rounded-circle shadow-sm position-absolute top-50 end-0 translate-middle-y"
                onClick={nextSlide}
                style={{ width: '40px', height: '40px' }}
              >
                <FontAwesomeIcon icon={faChevronRight} />
              </Button>
            </div>
          </Container>
        </section>


        {/* Product Process Flow */}
        <section className="process-flow elevated bg-light py-5">
          <Container>
            <h2 className="section-title secondary-text text-center mb-5 text-dark">Our Product Process Flow</h2>

            <Row className="text-center">
              <Col md={3} className="process-step mb-4">
                <div className="process-icon-container mx-auto mb-3">
                  <FontAwesomeIcon icon={faCogs} className="process-icon  fa-3x" />
                </div>
                <h4 className="secondary-text h5">Integration</h4>
                <p className="tertiary-text text-muted">Seamlessly integrate our solutions with your existing systems and data sources.</p>
              </Col>
              <Col md={3} className="process-step mb-4">
                <div className="process-icon-container mx-auto mb-3">
                  <FontAwesomeIcon icon={faFileAlt} className="process-icon  fa-3x" />
                </div>
                <h4 className="secondary-text h5">Processing</h4>
                <p className="tertiary-text text-muted">Intelligent processing of data and documents using advanced AI algorithms.</p>
              </Col>
              <Col md={3} className="process-step mb-4">
                <div className="process-icon-container mx-auto mb-3">
                  <FontAwesomeIcon icon={faChartLine} className="process-icon fa-3x" />
                </div>
                <h4 className="secondary-text h5">Analysis</h4>
                <p className="tertiary-text text-muted">Gain valuable insights and analytics from processed information.</p>
              </Col>
              <Col md={3} className="process-step mb-4">
                <div className="process-icon-container mx-auto mb-3">
                  <FontAwesomeIcon icon={faRocket} className="process-icon fa-3x" />
                </div>
                <h4 className="secondary-text h5">Automation</h4>
                <p className="tertiary-text text-muted">Automate workflows and repetitive tasks for increased efficiency.</p>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Product List */}
        <section className="product-list py-5 bg-white">
          <Container>
            <div className="section-header text-center mb-5">
              <h2 className="section-title secondary-text text-dark">
                Our Range of Intelligent Solutions
              </h2>
              <p className="section-description tertiary-text text-muted">
                Explore our suite of AI-powered products designed to drive efficiency and innovation.
              </p>
            </div>
            <Row className="product-grid justify-content-center">
              {products.map((product) => (
                <Col xs={12} sm={6} md={6} lg={3} xl={3} className="mb-4" key={product.name}>
                  <Card className="product-card h-100 shadow-sm border-0">
                    <Link to={product.link} className="accent-text">
                      <div className="product-card-image overflow-hidden d-flex align-items-center justify-content-center bg-light p-3" style={{ height: '220px' }}>
                        <Card.Img variant="top" src={product.image} alt={product.name} className="img-fluid" style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
                      </div>
                    </Link>
                    <Card.Body className="d-flex flex-column">
                      <Card.Title className="secondary-textpro h4">{product.name}</Card.Title>
                      <Card.Text className="tertiary-text flex-grow-1">{product.description.split('. ')[0]}.</Card.Text>
                      <Link to={product.link} className="accent-text text-decoration-none mt-3 fw-bold">Learn More &rarr;</Link>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          </Container>
        </section>


        {/* Call to Action */}
        < Row className="call-to-action elevated text-dark py-5 text-center mx-0" >
          <Col lg={8} className="mx-auto">
            <h2 className="display-5 fw-bold mb-3 text-dark">Ready to Transform Your Business?</h2>
            <p className="lead mb-4 text-dark">Contact us today to learn how our AI solutions can meet your specific needs.</p>
            <a
              href="https://wa.me/918870435343?text=Hi%20vijay%2C%0A%0AI%20am%20interested%20in%20your%20services%20and%20would%20like%20to%20know%20more%20details.%20Please%20get%20in%20touch%20with%20me."
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="light"
                size="lg"
                className="cta-button"
                style={{ backgroundColor: '#7F00FF', color: 'white', border: 'none' }}
              >
                Request a Consultation
              </Button>



            </a>


          </Col>
        </Row >

        <hr
          className="mt-4 mb-4"
          style={{
            height: '5px',             // bold thickness
            backgroundColor: '#6A0DAD', // solid Bootstrap blue
            border: 'none',
            padding: '0',
          }}
        />


      </Container >
      <DemoBookingPopup
        isOpen={isDemoPopupOpen}
        onClose={handleCloseDemoPopup}
      />
    </div >
  );
};

export default Product;