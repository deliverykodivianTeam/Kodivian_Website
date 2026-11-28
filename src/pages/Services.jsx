import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

import React, { useState, useEffect } from "react";
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import "../styles/Services.css";

// Icons
import {
    CheckCircleIcon,
    ArrowRightIcon,
    DocumentTextIcon,
    ShoppingCartIcon,
    CpuChipIcon,
    CubeTransparentIcon,
    BoltIcon,
    ShieldCheckIcon
} from "@heroicons/react/24/outline";

// Cloud & ERP Icons
import { FaAws } from "react-icons/fa";
import { VscAzure } from "react-icons/vsc";
import { SiGooglecloud } from "react-icons/si";
import { GrOracle } from "react-icons/gr";

// ERP Logos
import sapLogo from "../assets/SAP.png";
import quickbooksLogo from "../assets/QuickBooks.webp";
import sageLogo from "../assets/Sage_X3.webp";
import sysproLogo from "../assets/SYSPRO.webp";
import netsuiteLogo from "../assets/NetSuite.webp";

const Services = () => {
    const navigate = useNavigate();

    // Typing effect for the hero section
    const [typingText, setTypingText] = useState("");
    const fullText = "Empowering Organisations with Intelligent Automation";
    const [typingSpeed] = useState(50);
    const [typingComplete, setTypingComplete] = useState(false);
    const [activeWorkflowTab, setActiveWorkflowTab] = useState(0);

    useEffect(() => {
        let timer;
        if (typingText.length < fullText.length) {
            timer = setTimeout(() => {
                setTypingText(fullText.substring(0, typingText.length + 1));
            }, typingSpeed);
        } else {
            setTypingComplete(true);
            clearTimeout(timer);
        }
        return () => clearTimeout(timer);
    }, [typingText, fullText]);

    // Core Solutions Data
    const coreSolutions = [
        {
            id: "ap-ar",
            tag: "Scanify AI Suite",
            badge: "Solution 1",
            title: "Scanify AI – AP / AR Automation",
            icon: DocumentTextIcon,
            description: "ScanifyAI is Kodivian's intelligent document processing platform that automates Accounts Payable and Accounts Receivable workflows using advanced AI, OCR, and machine learning. It comes with fraud detection built in and integrates seamlessly with any ERP system.",
            supportedLabel: "Documents Supported",
            supportedText: "Invoices, Purchase Orders, Payment Advices & more",
            highlights: [
                "AI + OCR extraction, no templates needed",
                "3-way matching (Invoice, PO, GRN)",
                "Fraud detection: duplicate and tampering checks",
                "Single and multi-level approval workflows",
                "Seamless ERP integration"
            ],
            ctaText: "Explore AP/AR Automation",
            link: "/scanify"
        },
        {
            id: "rfq-po",
            tag: "Procurement Intelligence",
            badge: "Solution 2",
            title: "Scanify AI – RFQ to PO Automation",
            icon: ShoppingCartIcon,
            description: "ScanifyAI RFQ to PO is Kodivian's procurement automation solution that streamlines the journey from vendor quotations to purchase orders using advanced AI and OCR. It captures quotes, compares vendors, routes approvals and generates POs directly in your ERP, reducing manual effort and delays.",
            supportedLabel: "Documents Supported",
            supportedText: "RFQs, Vendor Quotations, Purchase Orders & more",
            highlights: [
                "Automatic capture of RFQs and vendor quotations",
                "AI + OCR extraction of prices, terms and delivery details",
                "Auto quote comparison with side-by-side vendor evaluation",
                "Single and multi-level approval workflows",
                "PO generation directly into your ERP"
            ],
            ctaText: "Explore RFQ to PO Solution",
            link: "/rfq-to-po"
        },
        {
            id: "low-code",
            tag: "Rapid Application Platform",
            badge: "Solution 3",
            title: "Kodivian Low-Code / No-Code Platform",
            icon: CpuChipIcon,
            description: "Kodivian Low-Code / No-Code is a flexible application development and process automation platform that lets organisations build custom workflows and business applications visually, with minimal coding. It connects to your existing systems, so you can automate the processes that slow your business down without replacing the tools you already use.",
            supportedLabel: "What You Can Build",
            supportedText: "Workflows, Forms, Approval Processes & Custom Applications",
            highlights: [
                "Visual builder for workflows and applications",
                "Automation of forms, approvals and routine tasks",
                "Custom automation and app development tailored to your processes",
                "Single and multi-level approval workflows",
                "Seamless connectivity with your existing systems"
            ],
            ctaText: "Explore Low-Code Platform",
            link: "/processbuilder"
        }
    ];

    // Workflow details for the interactive stepper
    const workflows = [
        {
            title: "Scanify AI: AP / AR Workflow",
            subtitle: "From raw invoice ingestion to automated ledger posting",
            steps: [
                {
                    step: "01",
                    title: "Document Ingestion",
                    desc: "Invoices received via email, scan, portal, or file share are captured instantly."
                },
                {
                    step: "02",
                    title: "AI Extraction & Check",
                    desc: "Advanced models extract line-item data and run validation and duplicate checks."
                },
                {
                    step: "03",
                    title: "3-Way Matching",
                    desc: "Automated verification against Purchase Orders (PO) and Goods Receipt Notes (GRN)."
                },
                {
                    step: "04",
                    title: "Approval & ERP Post",
                    desc: "Authorized invoices flow directly into your ERP ledger for scheduled payment."
                }
            ]
        },
        {
            title: "Scanify AI: RFQ to PO Workflow",
            subtitle: "From procurement requirement to validated purchase order",
            steps: [
                {
                    step: "01",
                    title: "RFQ Generation",
                    desc: "Requisitions are compiled and dispatched automatically to authorized vendors."
                },
                {
                    step: "02",
                    title: "Bid Normalization",
                    desc: "Vendor quotations in diverse formats are parsed and structured automatically."
                },
                {
                    step: "03",
                    title: "Comparative Analysis",
                    desc: "Algorithmic comparison on pricing, delivery timelines, terms, and compliance."
                },
                {
                    step: "04",
                    title: "Automated PO Issue",
                    desc: "Approved bids convert instantly into official POs and synchronize with ERP."
                }
            ]
        },
        {
            title: "Kodivian Low-Code Platform Workflow",
            subtitle: "From business requirement to enterprise deployment in hours",
            steps: [
                {
                    step: "01",
                    title: "Drag & Drop Design",
                    desc: "Assemble responsive forms, dashboards, and portals visually without code."
                },
                {
                    step: "02",
                    title: "Define Business Logic",
                    desc: "Map approvals, calculations, conditional rules, and notifications effortlessly."
                },
                {
                    step: "03",
                    title: "Enterprise Connect",
                    desc: "Hook into SQL/NoSQL databases, cloud services, and third-party APIs."
                },
                {
                    step: "04",
                    title: "One-Click Deploy",
                    desc: "Publish immediately to web and mobile users with strict role-based governance."
                }
            ]
        }
    ];

    return (
        <div className="services-page-wrapper">
            {/* Hero Section */}
            <div className="services-hero-section py-5 bg-white text-center">
                <Container className="py-4">
                    <Row className="justify-content-center">
                        <Col lg={10}>
                            <div className="mb-3">
                                <div className="hero-pill-badge">
                                    <span className="pulsing-dot"></span>
                                    Next-Gen Enterprise Solutions
                                </div>
                            </div>

                            <h1 className="display-4 fw-bold mb-3 text-dark">
                                {typingText}
                                {!typingComplete && (
                                    <span className="typed-cursor typed-cursor--blink">|</span>
                                )}
                            </h1>

                            <p className="lead mb-0 text-muted mx-auto" style={{ maxWidth: "820px", fontSize: "1.2rem" }}>
                                We are currently offering three key solutions designed to help organisations
                                streamline operations, improve efficiency, and accelerate digital transformation.
                            </p>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* Core Solutions Showcase Section */}
            <section id="core-solutions" className="py-5 bg-light">
                <Container>
                    <Row className="text-center mb-5">
                        <Col lg={9} className="mx-auto">
                            <span className="solution-badge-tag">Our Solutions</span>
                            <h2 className="display-5 fw-bold text-dark mb-3">Three Solutions. One Automation Partner.</h2>
                            <p className="lead text-muted">
                                From finance documents to procurement to custom applications, Kodivian covers the processes that slow your business down. Whether you are processing invoices, buying from vendors, or need a tool built around your own workflow, one partner handles it end to end.
                            </p>
                        </Col>
                    </Row>

                    <Row className="g-4 align-items-stretch">
                        {coreSolutions.map((solution, index) => {
                            const IconComponent = solution.icon;
                            return (
                                <Col key={solution.id} lg={4} md={6}>
                                    <div className="solution-primary-card p-4">
                                        <div className="d-flex justify-content-between align-items-start mb-3">
                                            <div className="solution-icon-wrapper mb-0">
                                                <IconComponent style={{ width: "32px", height: "32px" }} />
                                            </div>
                                            <span className="solution-badge-tag">{solution.badge}</span>
                                        </div>

                                        <h3 className="h4 fw-bold text-dark mb-2 solution-card-title">{solution.title}</h3>

                                        <p className="text-muted mb-3 solution-card-desc" style={{ fontSize: "0.92rem", lineHeight: "1.55" }}>
                                            {solution.description}
                                        </p>

                                        {solution.supportedText && (
                                            <div className="mb-4 p-2 px-3 rounded-2 solution-supported-box" style={{ backgroundColor: "#faf5ff", border: "1px dashed #d8b4fe" }}>
                                                <span className="fw-bold text-uppercase d-block mb-1" style={{ fontSize: "0.72rem", letterSpacing: "0.6px", color: "#6A057F" }}>
                                                    {solution.supportedLabel}:
                                                </span>
                                                <span className="text-dark" style={{ fontSize: "0.85rem", fontWeight: 500 }}>
                                                    {solution.supportedText}
                                                </span>
                                            </div>
                                        )}

                                        <div className="mb-4 flex-grow-1 solution-capabilities-block">
                                            <h6 className="fw-bold text-uppercase text-dark mb-3" style={{ fontSize: "0.8rem", letterSpacing: "0.6px" }}>
                                                Core Capabilities:
                                            </h6>
                                            <div className="d-flex flex-column">
                                                {solution.highlights.map((item, hIdx) => (
                                                    <div key={hIdx} className="solution-feature-item">
                                                        <CheckCircleIcon style={{ width: "18px", height: "18px" }} />
                                                        <span>{item}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="pt-3 border-top mt-auto d-flex flex-column gap-2">
                                            <Button
                                                variant="primary"
                                                onClick={() => navigate(solution.link)}
                                                className="w-100 py-2 d-flex align-items-center justify-content-center gap-2 rounded-3"
                                                style={{ backgroundColor: "#6A057F", borderColor: "#6A057F" }}
                                            >
                                                <span>{solution.ctaText}</span>
                                                <ArrowRightIcon style={{ width: "16px", height: "16px" }} />
                                            </Button>
                                            <Button
                                                variant="outline-dark"
                                                size="sm"
                                                onClick={() => navigate('/demo')}
                                                className="w-100 py-2 rounded-3"
                                            >
                                                Demo Booking
                                            </Button>
                                        </div>
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </section>

            {/* Interactive Solution Workflow Section */}
            <section className="py-5 bg-white">
                <Container>
                    <div className="workflow-section-box">
                        <Row className="text-center mb-4">
                            <Col lg={8} className="mx-auto">
                                <span className="solution-badge-tag">Operational Architecture</span>
                                <h2 className="display-6 fw-bold text-dark mb-2">How Our Solutions Execute</h2>
                                <p className="text-muted">
                                    Select a solution below to see how our automated pipelines streamline complex operations end-to-end.
                                </p>
                            </Col>
                        </Row>

                        {/* Tabs */}
                        <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
                            {coreSolutions.map((sol, index) => (
                                <button
                                    key={sol.id}
                                    type="button"
                                    onClick={() => setActiveWorkflowTab(index)}
                                    className={`workflow-tab-btn ${activeWorkflowTab === index ? "active" : ""}`}
                                >
                                    {sol.badge}
                                </button>
                            ))}
                        </div>

                        {/* Active Workflow Header */}
                        <div className="text-center mb-4">
                            <h4 className="fw-bold text-dark mb-1">{workflows[activeWorkflowTab].title}</h4>
                            <p className="text-muted small">{workflows[activeWorkflowTab].subtitle}</p>
                        </div>

                        {/* Steps Grid */}
                        <Row className="g-3">
                            {workflows[activeWorkflowTab].steps.map((st, sIdx) => (
                                <Col key={sIdx} lg={3} md={6}>
                                    <div className="workflow-step-card">
                                        <div className="step-number-circle">{st.step}</div>
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: "1.05rem" }}>{st.title}</h5>
                                        <p className="text-muted small mb-0">{st.desc}</p>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    </div>
                </Container>
            </section>

            {/* Measurable Business Impact Section */}
            <section className="py-5 bg-light">
                <Container>
                    <Row className="text-center mb-5">
                        <Col lg={8} className="mx-auto">
                            <span className="solution-badge-tag">Business Value</span>
                            <h2 className="display-6 fw-bold text-dark mb-2">Measurable Impact from Day One</h2>
                            <p className="text-muted">Proven operational results across document processing, procurement, and custom applications.</p>
                        </Col>
                    </Row>

                    <Row className="g-4">
                        <Col lg={3} sm={6}>
                            <div className="metric-highlight-card">
                                <div className="metric-highlight-number">99.5%</div>
                                <div className="metric-highlight-label">Data Extraction Accuracy</div>
                                <p className="text-muted small mt-2 mb-0">High-confidence OCR with multi-language & table extraction support.</p>
                            </div>
                        </Col>
                        <Col lg={3} sm={6}>
                            <div className="metric-highlight-card">
                                <div className="metric-highlight-number">75%</div>
                                <div className="metric-highlight-label">Procurement Cycle Reduction</div>
                                <p className="text-muted small mt-2 mb-0">Rapid vendor quote aggregation and automated PO approvals.</p>
                            </div>
                        </Col>
                        <Col lg={3} sm={6}>
                            <div className="metric-highlight-card">
                                <div className="metric-highlight-number">10x</div>
                                <div className="metric-highlight-label">Faster Application Delivery</div>
                                <p className="text-muted small mt-2 mb-0">Deploy departmental tools and forms without lengthy development cycles.</p>
                            </div>
                        </Col>
                        <Col lg={3} sm={6}>
                            <div className="metric-highlight-card">
                                <div className="metric-highlight-number">100%</div>
                                <div className="metric-highlight-label">Audit Trail & Compliance</div>
                                <p className="text-muted small mt-2 mb-0">Full visibility, role-based controls, and ISO-compliant data governance.</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Enterprise ERP & Cloud Integration Section */}
            <section className="py-5 bg-white" id="cloud-support">
                <Container>
                    <Row className="text-center mb-5">
                        <Col lg={8} className="mx-auto">
                            <span className="solution-badge-tag">Interoperability</span>
                            <h2 className="display-6 fw-bold text-dark mb-2">
                                Cloud Agnostic & Ready for Any ERP Ecosystem
                            </h2>
                            <p className="lead text-muted" style={{ fontSize: "1.05rem" }}>
                                Seamlessly connect Scanify AI and our Low-Code Platform with your current ERP, database, and cloud infrastructure.
                            </p>
                        </Col>
                    </Row>

                    <Row className="g-3 justify-content-center">
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <img src={sapLogo} alt="SAP" />
                                <div className="small fw-bold text-dark mt-2">SAP</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <img src={netsuiteLogo} alt="Oracle NetSuite" />
                                <div className="small fw-bold text-dark mt-2">NetSuite</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <img src={quickbooksLogo} alt="QuickBooks" />
                                <div className="small fw-bold text-dark mt-2">QuickBooks</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <img src={sageLogo} alt="Sage X3" />
                                <div className="small fw-bold text-dark mt-2">Sage X3</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <FaAws size={36} className="text-orange" />
                                <div className="small fw-bold text-dark mt-2">AWS</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <VscAzure size={36} className="text-azure-blue" />
                                <div className="small fw-bold text-dark mt-2">Microsoft Azure</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <SiGooglecloud size={36} className="text-google-green" />
                                <div className="small fw-bold text-dark mt-2">Google Cloud</div>
                            </div>
                        </Col>
                        <Col xs={6} sm={4} md={3} lg={2} className="text-center">
                            <div className="integration-badge-card">
                                <GrOracle size={36} className="text-oracle-red" />
                                <div className="small fw-bold text-dark mt-2">Oracle Cloud</div>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            {/* Final CTA Section */}
            <Container fluid className="py-5 bg-primary-purple text-white text-center mb-0">
                <Row className="justify-content-center">
                    <Col lg={8}>
                        <h2 className="display-5 fw-bold text-white mb-3">Let's Build the Future Together.</h2>
                        <p className="lead mb-0 text-white-75 fs-5">
                            Ready to transform your business with Scanify AI or our Low-Code Platform?
                            Schedule a discovery call with our solution architects today.
                        </p>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default Services;
