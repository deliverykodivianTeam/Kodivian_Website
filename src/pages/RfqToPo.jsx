import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Container,
    Row,
    Col,
    Button,
    Image,
    Accordion,
    Card,
    Table,
    Badge
} from 'react-bootstrap';
import {
    FaShoppingCart,
    FaFileInvoiceDollar,
    FaExchangeAlt,
    FaTasks,
    FaCheckCircle,
    FaCloudUploadAlt,
    FaNetworkWired,
    FaDownload,
    FaShieldAlt,
    FaBalanceScale,
    FaCogs,
    FaChartLine,
    FaTimesCircle,
    FaClock,
    FaArrowRight,
    FaCalculator,
    FaCheck,
    FaFileContract
} from "react-icons/fa";

import DemoBookingPopup from '../components/DemoBookingPopup';

// Primary Assets
import rfqHeroImage from "../assets/rfq-po-automation.jpg";
import workflowImage from "../assets/workflow.png";
import scannerImage from "../assets/Scannerimage.png";

// ERP Integration Logos
import quickbooksLogo from "../assets/QuickBooks.webp";
import sageLogo from "../assets/Sage_X3.webp";
import sapLogo from "../assets/SAP.png";
import sysproLogo from "../assets/SYSPRO.webp";
import netsuiteLogo from "../assets/NetSuite.webp";

// Partner & ERP images
import img1 from "../assets/image-1.jpeg";
import img2 from "../assets/image-2.jpeg";
import img3 from "../assets/image -7.png";
import img4 from "../assets/image -6.png";
import img5 from "../assets/image-5.jpeg";

// Styles
import '../styles/RfqToPo.css';

const rfqFaqData = [
    {
        question: 'What file formats can vendors submit quotes in for Scanify AI to process?',
        answer: 'Scanify AI accepts supplier quotations in PDF, scanned images (PNG, JPEG, TIFF), Excel spreadsheets (.xlsx, .csv), and directly from email bodies or attachments. Our layout-aware OCR processes structured, semi-structured, and unstructured quotes without requiring pre-configured templates.'
    },
    {
        question: 'How does the automated side-by-side bid comparison work?',
        answer: 'Scanify AI extracts all line items, unit prices, delivery schedules, freight terms, and payment terms from each vendor quotation. It normalizes units of measure (UOM) and currencies, and then presents an interactive comparison matrix highlighting the lowest landed cost, fastest delivery, and overall vendor compliance score.'
    },
    {
        question: 'Does Scanify AI integrate with SAP S/4HANA and other ERP systems?',
        answer: 'Yes! Scanify AI features bi-directional API integration with SAP S/4HANA, SAP ECC, Oracle Fusion, NetSuite, Microsoft Dynamics 365, QuickBooks, and custom ERPs. It automatically pulls Purchase Requisitions (PR) and posts finalized, approved Purchase Orders (PO) back into the ERP with full document reference tracking.'
    },
    {
        question: 'Can we configure multi-tier approval workflows for PO issuance?',
        answer: 'Absolutely. You can define custom multi-level authorization matrices based on purchase order value, department, category, and budget thresholds. Notifications and one-click approvals can be handled directly via email or the dashboard.'
    },
    {
        question: 'How does Scanify AI prevent pricing discrepancies and unauthorized spend?',
        answer: 'The system validates vendor quotation rates against contracted master pricing, historical PO rates, and initial PR budgets. Any price inflation, abnormal variance, or unexpected surcharge is flagged immediately for procurement buyer review.'
    }
];

const RfqToPo = () => {
    const navigate = useNavigate();

    // State for Demo popup
    const [isPopupOpen, setIsPopupOpen] = useState(false);

    const handleOpenPopup = () => setIsPopupOpen(true);
    const handleClosePopup = () => setIsPopupOpen(false);

    return (
        <div className="rfq-page">

            {/* TOP HEADER / BREADCRUMB SECTION */}
            <div className="rfq-hero-secondary text-center py-5">
                <Container>
                    <div className="d-flex justify-content-center mb-3">
                        <span className="rfq-badge">
                            <FaShoppingCart className="me-1" /> Kodivian Scanify AI Suite
                        </span>
                    </div>
                    <h1 className="rfq-hero-title display-4 fw-bold mb-3">
                        Scanify AI – <span className="rfq-violet-text">RFQ to PO Automation</span>
                    </h1>
                    <p className="lead text-muted mx-auto mb-0" style={{ maxWidth: '850px' }}>
                        Streamlining the enterprise procurement lifecycle from Request for Quotation (RFQ) to Purchase Order (PO). Eliminate manual bid compilation, automate multi-vendor quote OCR, compare proposals side-by-side, and post validated POs directly to SAP S/4HANA & leading ERPs.
                    </p>
                </Container>
            </div>

            {/* HERO SECTION */}
            <div className="rfq-hero py-5">
                <Container>
                    <Row className="align-items-center g-5">
                        <Col lg={6} className="text-center text-lg-start">
                            <div className="mb-3">
                                <Badge bg="dark" className="px-3 py-2 text-uppercase rounded-pill fw-semibold" style={{ letterSpacing: '1px' }}>
                                    Autonomous Sourcing & Procurement
                                </Badge>
                            </div>
                            <h2 className="display-5 fw-bold mb-4" style={{ color: '#1a1a2e', lineHeight: 1.2 }}>
                                Transform Vendor Quotation Chaos into Audit-Ready Purchase Orders
                            </h2>
                            <p className="lead text-muted mb-4">
                                Stop wasting hundreds of hours copying vendor quotes into spreadsheets. Scanify AI ingests multi-vendor proposals across any layout, extracts line-item prices and lead times with 99%+ accuracy, and generates optimized POs ready for approval.
                            </p>

                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start mb-5">
                                <Button
                                    variant="primary"
                                    size="lg"
                                    className="rounded-pill px-4 py-3 fw-bold"
                                    style={{ backgroundColor: '#6A057F', borderColor: '#6A057F' }}
                                    onClick={() => navigate('/demo')}
                                >
                                    Book a Procurement Demo
                                </Button>
                                <Button
                                    variant="outline-dark"
                                    size="lg"
                                    className="rounded-pill px-4 py-3 fw-bold"
                                    onClick={() => {
                                        const el = document.getElementById('rfq-lifecycle');
                                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                                    }}
                                >
                                    Explore 4-Step Process <FaArrowRight className="ms-2 small" />
                                </Button>
                            </div>

                            {/* Trust badges */}
                            <div className="pt-2 border-top">
                                <p className="small text-muted mb-2 fw-semibold">
                                    DESIGNED FOR STRATEGIC BUYERS, SOURCING MANAGERS & CFOs
                                </p>
                                <div className="d-flex flex-wrap gap-4 justify-content-center justify-content-lg-start text-muted small fw-semibold">
                                    <span><FaCheck className="text-success me-1" /> SAP S/4HANA Bi-Directional Sync</span>
                                    <span><FaCheck className="text-success me-1" /> Zero Template Training</span>
                                    <span><FaCheck className="text-success me-1" /> Complete Audit Trail</span>
                                </div>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="rfq-hero-img-card">
                                <div className="rfq-floating-badge badge-top">
                                    <span className="p-1 rounded-circle bg-success text-white d-inline-flex"><FaCheck size={10} /></span>
                                    <span>AI Multi-Vendor Normalization Active</span>
                                </div>
                                <Image
                                    src={rfqHeroImage}
                                    alt="Scanify AI RFQ to PO Automation Workflow"
                                    className="rfq-hero-img shadow-sm"
                                />
                                <div className="rfq-floating-badge badge-bottom">
                                    <span className="p-1 rounded-circle bg-primary text-white d-inline-flex"><FaExchangeAlt size={10} /></span>
                                    <span>SAP S/4HANA PO Generation Ready</span>
                                </div>
                            </div>
                        </Col>
                    </Row>

                    {/* KEY STATS COUNTER */}
                    <Row className="g-4 mt-4">
                        {[
                            { stat: "75%", label: "Faster Quote-to-PO Turnaround", desc: "Automate quote aggregation in minutes instead of days." },
                            { stat: "100%", label: "Multi-Format Quote Extraction", desc: "PDFs, scans, Excel sheets, and email attachments parsed flawlessly." },
                            { stat: "10-15%", label: "Direct Sourcing Cost Savings", desc: "Algorithmic side-by-side bid negotiation and variance detection." },
                            { stat: "0", label: "Manual Data Entry Errors", desc: "Direct validation against vendor masters, tax rules, and PR budgets." }
                        ].map((s, idx) => (
                            <Col md={6} lg={3} key={idx}>
                                <div className="rfq-stat-card h-100">
                                    <div className="rfq-stat-num">{s.stat}</div>
                                    <div className="fw-bold text-dark mb-1">{s.label}</div>
                                    <div className="rfq-stat-label">{s.desc}</div>
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>

            {/* PAIN VS SCANIFY AI COMPARISON */}
            <div className="rfq-compare-section py-5">
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Operational Comparison</span>
                        <h2 className="display-5 fw-bold text-dark">
                            The Procurement Challenge vs The Scanify AI Advantage
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '750px' }}>
                            Compare legacy manual procurement workflows with autonomous, AI-powered quote analysis and PO issuance.
                        </p>
                    </div>

                    <Row className="g-4">
                        <Col lg={6}>
                            <div className="rfq-pain-card">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="p-2 rounded-circle bg-danger bg-opacity-10 text-danger">
                                        <FaTimesCircle size={28} />
                                    </div>
                                    <h3 className="h4 fw-bold text-danger mb-0">Traditional Procurement Bottlenecks</h3>
                                </div>
                                <ul className="rfq-compare-list">
                                    <li>
                                        <FaTimesCircle className="text-danger mt-1 flex-shrink-0" />
                                        <span><strong>Scattered Inboxes & Unstructured Formats:</strong> Suppliers send bids in wildly differing layouts, scanned images, Excel files, and email bodies, demanding hours of deciphering.</span>
                                    </li>
                                    <li>
                                        <FaTimesCircle className="text-danger mt-1 flex-shrink-0" />
                                        <span><strong>Error-Prone Manual Excel Comparison:</strong> Procurement buyers spend days manually re-entering line-item prices, unit conversions, and freight terms into comparison sheets.</span>
                                    </li>
                                    <li>
                                        <FaTimesCircle className="text-danger mt-1 flex-shrink-0" />
                                        <span><strong>Hidden Taxes & Discrepancies:</strong> Inconsistent freight costs, varying GST rates, and conflicting incoterms slip through undetected, inflating landed costs.</span>
                                    </li>
                                    <li>
                                        <FaTimesCircle className="text-danger mt-1 flex-shrink-0" />
                                        <span><strong>Slow Approval Cycles & PO Re-Keying:</strong> High-value orders get stuck in email approval queues, followed by duplicate data entry into ERP systems.</span>
                                    </li>
                                </ul>
                            </div>
                        </Col>

                        <Col lg={6}>
                            <div className="rfq-solution-card">
                                <div className="d-flex align-items-center gap-3 mb-3">
                                    <div className="p-2 rounded-circle text-white" style={{ backgroundColor: '#6A057F' }}>
                                        <FaCheckCircle size={28} />
                                    </div>
                                    <h3 className="h4 fw-bold rfq-violet-text mb-0">Scanify AI Autonomous RFQ to PO</h3>
                                </div>
                                <ul className="rfq-compare-list">
                                    <li>
                                        <FaCheckCircle className="text-success mt-1 flex-shrink-0" />
                                        <span><strong>Unified AI Multi-Vendor Ingestion:</strong> Connect your sourcing inbox or portal. AI extracts rates, part numbers, and terms from any vendor layout automatically.</span>
                                    </li>
                                    <li>
                                        <FaCheckCircle className="text-success mt-1 flex-shrink-0" />
                                        <span><strong>Automated Normalization & Comparison Matrix:</strong> Harmonizes units of measure (e.g., metric tons to kg), currencies, and delivery dates in an interactive side-by-side grid.</span>
                                    </li>
                                    <li>
                                        <FaCheckCircle className="text-success mt-1 flex-shrink-0" />
                                        <span><strong>Landed Cost & Anomaly Detection:</strong> Calculates true total landed cost (taxes + duties + freight) and flags price surges against historical PO benchmarks.</span>
                                    </li>
                                    <li>
                                        <FaCheckCircle className="text-success mt-1 flex-shrink-0" />
                                        <span><strong>One-Click Approval & Direct ERP PO Creation:</strong> Approvers review bids on mobile/web; winning proposals convert instantaneously into verified SAP S/4HANA POs.</span>
                                    </li>
                                </ul>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* 4-STEP END-TO-END LIFECYCLE */}
            <div className="py-5" id="rfq-lifecycle" style={{ backgroundColor: '#ffffff' }}>
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Process Architecture</span>
                        <h2 className="display-5 fw-bold text-dark">
                            How the RFQ to PO Pipeline Executes
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '780px' }}>
                            A synchronized, closed-loop workflow that takes procurement operations from initial requisition to validated ERP purchase orders without human bottleneck.
                        </p>
                    </div>

                    <Row className="g-4">
                        {[
                            {
                                step: "01",
                                title: "Requisition & RFQ Dispatch",
                                icon: FaFileContract,
                                desc: "Ingests Purchase Requisitions (PR) from ERP or internal stakeholders. Standardized RFQ packets are automatically prepared with technical specs and dispatched to approved vendors.",
                                highlights: ["ERP Requisition Sync", "Approved Vendor Directory", "Automated Dispatch & Deadlines"]
                            },
                            {
                                step: "02",
                                title: "Intelligent Quote Ingestion & OCR",
                                icon: FaCloudUploadAlt,
                                desc: "Suppliers submit quotes via email, portal, or file upload. Scanify AI's layout-agnostic OCR extracts line-item rates, delivery lead times, discounts, and tax codes.",
                                highlights: ["Layout-Aware AI Parsing", "Multi-Language & Currency", "Zero Rigid Templates"]
                            },
                            {
                                step: "03",
                                title: "Comparative Evaluation & Scoring",
                                icon: FaBalanceScale,
                                desc: "A live multi-vendor comparison matrix evaluates proposals across unit prices, lead times, historical performance, and payment terms, recommending the winning bid.",
                                highlights: ["Dynamic Side-by-Side Matrix", "True Landed Cost Calculation", "Outlier & Price Surge Alerts"]
                            },
                            {
                                step: "04",
                                title: "Approval Routing & ERP PO Sync",
                                icon: FaExchangeAlt,
                                desc: "Routed through configurable approval hierarchies. Upon sign-off, Scanify AI auto-generates the Purchase Order and synchronizes directly with SAP S/4HANA or other ERPs.",
                                highlights: ["Multi-Tier Hierarchy Approvals", "Bi-Directional SAP Posting", "Full Audit Log & Document Lock"]
                            }
                        ].map((item, idx) => {
                            const StepIcon = item.icon;
                            return (
                                <Col md={6} lg={3} key={idx}>
                                    <div className="rfq-step-card">
                                        <div className="d-flex justify-content-between align-items-center mb-3">
                                            <span className="rfq-step-badge">STEP {item.step}</span>
                                            {StepIcon && <StepIcon className="rfq-violet-text fs-4" />}
                                        </div>
                                        <h4 className="h5 fw-bold text-dark mb-3">{item.title}</h4>
                                        <p className="text-muted small mb-4">{item.desc}</p>
                                        <ul className="list-unstyled mb-0 pt-2 border-top">
                                            {item.highlights.map((h, hIdx) => (
                                                <li key={hIdx} className="small text-muted mb-1 d-flex align-items-center gap-2">
                                                    <FaCheck className="text-success small flex-shrink-0" />
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </div>

            {/* LIVE COMPARATIVE BID ANALYSIS MATRIX (INTERACTIVE PREVIEW) */}
            <div className="py-5" style={{ backgroundColor: '#fcfaff' }}>
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Automated Decision Matrix</span>
                        <h2 className="display-5 fw-bold text-dark">
                            Algorithmic Bid Evaluation & Normalization
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '780px' }}>
                            Scanify AI normalizes competing vendor quotes across varying units of measurement, delivery timelines, and tax structures into a unified evaluation matrix.
                        </p>
                    </div>

                    <div className="rfq-matrix-card p-3 p-md-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 px-2">
                            <div>
                                <h4 className="fw-bold mb-1 rfq-violet-text">RFQ-2026-0891: Precision Industrial Valves (Qty: 500 Units)</h4>
                                <span className="text-muted small">Target Budget: ₹ 14,00,000 | Delivery Required: Within 30 Days</span>
                            </div>
                            <Badge bg="success" className="px-3 py-2 rounded-pill mt-2 mt-md-0">
                                3 Quotes Ingested & Evaluated
                            </Badge>
                        </div>

                        <div className="table-responsive">
                            <Table hover className="rfq-matrix-table align-middle">
                                <thead>
                                    <tr>
                                        <th>Evaluation Metric</th>
                                        <th>Vendor Alpha (Industrial Supplies)</th>
                                        <th className="rfq-winning-row">
                                            <div className="d-flex align-items-center justify-content-between">
                                                <span>Vendor Beta (Global Precision)</span>
                                                <Badge bg="primary" style={{ backgroundColor: '#6A057F' }}>RECOMMENDED</Badge>
                                            </div>
                                        </th>
                                        <th>Vendor Gamma (Apex Equipments)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td><strong>Quoted Unit Price</strong></td>
                                        <td>₹ 2,750 / Unit</td>
                                        <td className="rfq-winning-row"><strong>₹ 2,420 / Unit</strong> <span className="text-success small fw-bold">(-12%)</span></td>
                                        <td>₹ 2,890 / Unit</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Delivery Lead Time</strong></td>
                                        <td>45 Days <span className="text-danger small">(Exceeds Target)</span></td>
                                        <td className="rfq-winning-row"><strong>21 Days</strong> <span className="text-success small">(Fastest)</span></td>
                                        <td>28 Days</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Payment Terms</strong></td>
                                        <td>30 Days Net</td>
                                        <td className="rfq-winning-row"><strong>60 Days Net</strong></td>
                                        <td>15 Days Advance</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Freight & Incoterms</strong></td>
                                        <td>Ex-Works (+ ₹ 45,000)</td>
                                        <td className="rfq-winning-row"><strong>DDP (Inclusive Freight)</strong></td>
                                        <td>FOB Port (+ ₹ 60,000)</td>
                                    </tr>
                                    <tr>
                                        <td><strong>Total Landed Cost</strong></td>
                                        <td>₹ 14,20,000</td>
                                        <td className="rfq-winning-row"><strong className="text-success fs-5">₹ 12,10,000</strong> <span className="text-success small fw-bold">(Savings: ₹ 2,10,000)</span></td>
                                        <td>₹ 15,05,000</td>
                                    </tr>
                                    <tr>
                                        <td><strong>AI Compliance Score</strong></td>
                                        <td><Badge bg="secondary">82 / 100</Badge></td>
                                        <td className="rfq-winning-row"><Badge bg="success">96 / 100 (Optimal)</Badge></td>
                                        <td><Badge bg="warning" text="dark">74 / 100</Badge></td>
                                    </tr>
                                    <tr>
                                        <td><strong>Action</strong></td>
                                        <td><Button size="sm" variant="outline-secondary">Review Bid</Button></td>
                                        <td className="rfq-winning-row">
                                            <Button
                                                size="sm"
                                                variant="primary"
                                                style={{ backgroundColor: '#6A057F', borderColor: '#6A057F' }}
                                            >
                                                Generate PO in SAP
                                            </Button>
                                        </td>
                                        <td><Button size="sm" variant="outline-secondary">Review Bid</Button></td>
                                    </tr>
                                </tbody>
                            </Table>
                        </div>
                    </div>
                </Container>
            </div>

            {/* EXTRACTABLE DATA FIELDS SECTION */}
            <div className="py-5" style={{ backgroundColor: '#ffffff' }}>
                <Container>
                    <Row className="align-items-center mb-5">
                        <Col lg={5} className="text-center mb-4 mb-lg-0">
                            <Image
                                src={scannerImage}
                                alt="Scanify AI Procurement Data Extraction"
                                fluid
                                className="rounded-4 shadow-lg"
                                style={{ maxHeight: '420px', objectFit: 'contain' }}
                            />
                        </Col>
                        <Col lg={7} className="px-lg-4">
                            <span className="rfq-badge mb-2">High-Precision OCR Data Points</span>
                            <h2 className="display-6 fw-bold mb-3 text-dark">
                                Extractable Procurement & RFQ Data Attributes
                            </h2>
                            <p className="text-muted lead mb-4">
                                Our purpose-built procurement OCR models identify, normalize, and validate over 60 critical commercial attributes across vendor proposals and purchase orders.
                            </p>

                            <Row className="g-3">
                                {[
                                    {
                                        category: "RFQ Header Details",
                                        fields: ["RFQ Number", "Requisition Date", "Target Delivery Date", "Currency", "Buyer Contact", "Cost Center", "Incoterms"]
                                    },
                                    {
                                        category: "Supplier & Bid Profile",
                                        fields: ["Vendor Legal Name", "Vendor Code", "Quotation Number", "Validity Expiry", "GST / Tax ID", "Payment Terms", "Bank Details"]
                                    },
                                    {
                                        category: "Line Item Particulars",
                                        fields: ["Part / Item Code", "Material Description", "Quantity Quoted", "Unit of Measure (UOM)", "Unit Rate", "Discount %", "Landed Cost"]
                                    },
                                    {
                                        category: "Taxes & Compliance",
                                        fields: ["HSN / SAC Code", "CGST / SGST / IGST", "Freight & Insurance", "Minimum Order Qty (MOQ)", "Warranty Terms", "Tolerance Margins"]
                                    }
                                ].map((group, gIdx) => (
                                    <Col sm={6} key={gIdx}>
                                        <div className="rfq-field-group">
                                            <h5 className="fw-bold rfq-violet-text mb-3">{group.category}</h5>
                                            <div className="d-flex flex-wrap gap-2">
                                                {group.fields.map((f, fIdx) => (
                                                    <span key={fIdx} className="rfq-field-pill">
                                                        <FaCheck className="text-success small" /> {f}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        </Col>
                    </Row>
                </Container>
            </div>

            {/* CORE CAPABILITIES GRID */}
            <div className="py-5" style={{ backgroundColor: '#faf8fd' }}>
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Enterprise Capabilities</span>
                        <h2 className="display-5 fw-bold text-dark">
                            Built for Enterprise Sourcing & Supply Chains
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '780px' }}>
                            Engineered to handle high-volume procurement complexity across manufacturing, retail, food services, healthcare, and engineering industries.
                        </p>
                    </div>

                    <Row className="g-4">
                        {[
                            {
                                icon: FaCloudUploadAlt,
                                title: "Layout-Agnostic Quote Extraction",
                                desc: "No more rigid templates. Scanify AI's contextual machine learning parses vendor quotes from any supplier layout, including complex multi-page tables and PDFs."
                            },
                            {
                                icon: FaBalanceScale,
                                title: "Multi-Currency & UOM Normalization",
                                desc: "Automatically converts varying currencies and conflicting units of measure (e.g. kilograms, metric tons, cartons, pieces) into a standardized baseline."
                            },
                            {
                                icon: FaShieldAlt,
                                title: "Rogue Spend & Discrepancy Detection",
                                desc: "Flags pricing anomalies, unapproved surcharges, and variance from master contracts before purchase orders are issued and funds are committed."
                            },
                            {
                                icon: FaExchangeAlt,
                                title: "Bi-Directional ERP PO Synchronization",
                                desc: "Approved purchase orders post straight into SAP S/4HANA, Oracle ERP Cloud, and Microsoft Dynamics with direct document link associations."
                            },
                            {
                                icon: FaCogs,
                                title: "Configurable Approval Hierarchies",
                                desc: "Set up granular role-based routing based on departmental budget thresholds, plant locations, or procurement categories for swift executive sign-offs."
                            },
                            {
                                icon: FaChartLine,
                                title: "Spend Analytics & Historical Bids",
                                desc: "Gain instant visibility into price trend histories, supplier lead-time reliability, and cumulative procurement volume discounts."
                            }
                        ].map((cap, idx) => {
                            const CapIcon = cap.icon;
                            return (
                                <Col md={6} lg={4} key={idx}>
                                    <div className="rfq-feature-card">
                                        <div className="rfq-feature-icon-wrapper">
                                            {CapIcon && <CapIcon />}
                                        </div>
                                        <h4 className="h5 fw-bold text-dark mb-2">{cap.title}</h4>
                                        <p className="text-muted small mb-0">{cap.desc}</p>
                                    </div>
                                </Col>
                            );
                        })}
                    </Row>
                </Container>
            </div>

            {/* ERP & ENTERPRISE INTEGRATIONS */}
            <div className="rfq-integrations-section py-5">
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Seamless System Connectivity</span>
                        <h2 className="display-5 fw-bold text-dark">
                            Integrates Directly with Your ERP Ecosystem
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '750px' }}>
                            Connects out-of-the-box with leading enterprise resource planning suites via bi-directional REST APIs, RFCs, and secure webhooks.
                        </p>
                    </div>

                    <Row className="g-3 justify-content-center">
                        {[
                            { name: "SAP S/4HANA", logo: sapLogo },
                            { name: "NetSuite", logo: netsuiteLogo },
                            { name: "QuickBooks", logo: quickbooksLogo },
                            { name: "Syspro", logo: sysproLogo },
                            { name: "Sage X3", logo: sageLogo },
                            { name: "ERP Connector 1", logo: img1 },
                            { name: "ERP Connector 2", logo: img2 },
                            { name: "ERP Connector 3", logo: img3 },
                            { name: "ERP Connector 4", logo: img4 },
                            { name: "ERP Connector 5", logo: img5 },
                        ].map((erp, idx) => (
                            <Col xs={6} sm={4} md={3} lg={2} key={idx}>
                                <div className="rfq-integration-logo-card">
                                    <Image src={erp.logo} alt={erp.name} className="rfq-integration-logo-img" />
                                </div>
                            </Col>
                        ))}
                    </Row>
                </Container>
            </div>

            {/* FAQ SECTION */}
            <div className="py-5" style={{ backgroundColor: '#ffffff' }}>
                <Container>
                    <div className="text-center mb-5">
                        <span className="rfq-badge mb-2">Common Inquiries</span>
                        <h2 className="display-5 fw-bold text-dark">
                            Frequently Asked Questions
                        </h2>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: '750px' }}>
                            Everything you need to know about implementing autonomous RFQ to PO procurement automation.
                        </p>
                    </div>

                    <Accordion defaultActiveKey="0" className="mx-auto mb-5" style={{ maxWidth: '850px' }}>
                        {rfqFaqData.map((faq, index) => (
                            <Accordion.Item eventKey={String(index)} key={index} className="mb-3 border rounded-3 overflow-hidden shadow-sm">
                                <Accordion.Header>
                                    <span className="fw-bold">{faq.question}</span>
                                </Accordion.Header>
                                <Accordion.Body className="text-muted" style={{ lineHeight: 1.6 }}>
                                    {faq.answer}
                                </Accordion.Body>
                            </Accordion.Item>
                        ))}
                    </Accordion>
                </Container>
            </div>

            {/* BOTTOM CALL TO ACTION BANNER */}
            <div className="py-5" style={{ backgroundColor: '#faf8fd' }}>
                <Container>
                    <div className="rfq-cta-banner text-center">
                        <h2 className="display-5 fw-bold mb-3" style={{ color: '#ffffff' }}>
                            Ready to Modernize Your Sourcing & PO Workflows?
                        </h2>
                        <p className="lead mx-auto mb-4" style={{ maxWidth: '750px', color: '#ffffff', opacity: 0.95 }}>
                            Join forward-looking enterprises accelerating procurement turnarounds by 75% with Scanify AI. Schedule an interactive assessment with our solution architects today.
                        </p>
                        <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
                            <Button
                                variant="light"
                                className="rounded-pill px-4 py-2 fw-semibold text-dark shadow-sm"
                                onClick={() => navigate('/demo')}
                            >
                                Request Solution Demo
                            </Button>
                            <Button
                                variant="outline-light"
                                className="rounded-pill px-4 py-2 fw-semibold"
                                onClick={() => navigate('/contact')}
                            >
                                Contact Sales Team
                            </Button>
                        </div>
                    </div>
                </Container>
            </div>

            {/* Popup */}
            <DemoBookingPopup isOpen={isPopupOpen} onClose={handleClosePopup} />
        </div>
    );
};

export default RfqToPo;
