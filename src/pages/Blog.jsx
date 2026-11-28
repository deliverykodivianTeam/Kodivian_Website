import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import '../styles/Blog.css';
import blogjkf from "../assets/blogjkf.png";
import svc0004 from "../assets/SVC0004.jpeg";
import svg_0004 from "../assets/SVG - 0004.jpg";
import svg_0060 from "../assets/SVG - 0060.jpg";
import svg_0070 from "../assets/SVG - 0070.jpg";
import svg_0225 from "../assets/SVG - 0225.jpg";
import svg_0296 from "../assets/SVG - 0296.jpg";
import svg_0322 from "../assets/SVG - 0322.jpg";
import svg_0326 from "../assets/SVG - 0326.jpg";
import svg_0001 from "../assets/SVG- 0001.jpeg";
import svg_0002 from "../assets/SVG- 0002.jpeg";
import svg_0003 from "../assets/SVG- 0003.jpeg";
import svg_0006 from "../assets/SVG-0006.png";
import img_6Q8A5617 from "../assets/6Q8A5617.JPG";
import img_6Q8A5630 from "../assets/6Q8A5630.JPG";
import img_6Q8A5698 from "../assets/6Q8A5698.JPG";
import img_6Q8A5738 from "../assets/6Q8A5738.JPG";
import office1 from "../assets/office1.jpeg";
import office2 from "../assets/office2.jpeg";
import event_4L1A2506 from "../assets/4L1A2506.JPG";
import event_4L1A2777 from "../assets/4L1A2777.JPG";
import scanify from "../assets/scanify.png";
import scanifyLogo1 from "../assets/scanify-logo1.png";
import event_4L1A2183 from "../assets/4L1A2183.JPG";
import event_4L1A2212 from "../assets/4L1A2212.JPG";
import event_4L1A2488 from "../assets/4L1A2488.JPG";
import event_4L1A2699 from "../assets/4L1A2699.JPG";
import event_4L1A2159 from "../assets/4L1A2159.JPG";
import event_4L1A2179 from "../assets/4L1A2179.JPG";
import event_4L1A2235 from "../assets/4L1A2235.JPG";
import event_4L1A2241 from "../assets/4L1A2241.JPG";
import event_4L1A2745 from "../assets/4L1A2745.JPG";
import event_4L1A2779 from "../assets/4L1A2779.JPG";
import event_4L1A2163 from "../assets/4L1A2163.JPG";
import event_4L1A2689 from "../assets/4L1A2689.JPG";
import event_4L1A2204 from "../assets/4L1A2204.JPG";
import event_4L1A1979 from "../assets/4L1A1979.JPG";
import event_4L1A2231 from "../assets/4L1A2231.JPG";
import bctBanner from "../assets/bct-partnership-banner.png";
import bctBan from "../assets/bct-partnership-post.png";
import teamAward from "../assets/team_award.jpg";
import teamLunch from "../assets/team_lunch.jpg";
import rassenseBanner from "../assets/rassense-partnership-banner.png";
import rassenseLogo from "../assets/rassense-logo.png";



// Initial Mock Photos (24 Photos for the main gallery grid)
const initialPhotos = [
    { id: 27, url: event_4L1A2506, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 28, url: event_4L1A2777, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 29, url: event_4L1A2183, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 30, url: event_4L1A2212, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 31, url: event_4L1A2488, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 32, url: event_4L1A2699, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 33, url: event_4L1A2159, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 34, url: event_4L1A2179, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 35, url: event_4L1A2235, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 36, url: event_4L1A2241, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 37, url: event_4L1A2745, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 38, url: event_4L1A2779, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 39, url: event_4L1A2163, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 41, url: event_4L1A2689, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 42, url: event_4L1A2204, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 43, url: event_4L1A1979, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },
    { id: 44, url: event_4L1A2231, title: "Annual Day", category: "Diwali Celebration", date: "Nov 2025" },

    { id: 101, url: svg_0070, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 102, url: svg_0001, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 103, url: svg_0002, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 104, url: svg_0003, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 105, url: svg_0004, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 106, url: svc0004, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 107, url: svg_0060, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 108, url: svg_0225, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 109, url: svg_0296, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },
    { id: 110, url: svg_0322, title: "Kodivian Goes Gold", category: "CFO Event", date: "June 2026" },

    { id: 201, url: bctBanner, title: "Strategic Reseller Partnership", category: "Partnership", date: "Aug 2026" },
    { id: 202, url: bctBan, title: "Strategic Reseller Partnership", category: "Partnership", date: "Aug 2026" },
    { id: 203, url: rassenseBanner, title: "Rassense Strategic Partnership", category: "Partnership", date: "Nov 2026" },

    { id: 301, url: teamAward, title: "Kaizen Best Team Work Award", category: "Team", date: "April 2026" },
    { id: 302, url: teamLunch, title: "Team Outing Lunch", category: "Team", date: "Dec 2026" }
];

// Events Data
const eventsData = [
    {
        id: "rassense-partnership-case-study",
        title: "Rassense Private Limited Partners with Kodivian to Automate Invoice Processing with Scanify AI and SAP S/4HANA",
        subtitle: "Transforming Accounts Payable Operations Through AI-Powered Invoice Automation and Three-Way Matching",
        date: "November 26, 2026",
        category: "Partnerships",
        summary: "Rassense Private Limited, one of India's largest contract catering and workplace dining leaders serving 3,25,000+ meals daily, partners with Kodivian Technologies to automate Accounts Payable invoice verification, three-way matching (PO-GRN-Invoice), and SAP S/4HANA integration using Scanify AI.",
        content: (
            <div className="event-modal-rich-content text-start">
                <div className="mb-4">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.25rem' }}>About the Client:</h4>
                    <p className="text-secondary mb-0" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        Rassense Private Limited is one of India's largest domestically owned food services and contract catering companies, delivering workplace dining solutions across corporate, industrial, healthcare, educational, and institutional sectors. With operations spanning across India and over 3,25,000 meals served daily, Rassense focuses on operational excellence, technology-driven processes, and high-quality service delivery.
                    </p>
                </div>

                <div className="mb-4">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.25rem' }}>The Challenge:</h4>
                    <p className="text-secondary mb-2" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        Managing large volumes of supplier invoices requires accurate verification against Purchase Orders (POs) and Goods Receipt Notes (GRNs).
                    </p>
                    <p className="text-secondary mb-2" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        Manual invoice verification can create operational challenges, including:
                    </p>
                    <ul className="ps-4 mb-3 text-secondary" style={{ lineHeight: '1.8', fontSize: '1.02rem' }}>
                        <li>Time-consuming invoice verification processes.</li>
                        <li>Manual comparison of invoice, PO, and GRN details.</li>
                        <li>Difficulty identifying quantity and pricing discrepancies.</li>
                        <li>Delays in invoice approval and posting.</li>
                        <li>Increased risk of duplicate invoices and data entry errors.</li>
                        <li>Limited visibility into invoice processing status.</li>
                    </ul>
                    <p className="text-secondary mb-0" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        Rassense required an intelligent automation solution integrated with SAP S/4HANA to streamline its Accounts Payable operations.
                    </p>
                </div>

                <div className="mb-4">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.25rem' }}>The Solution: Kodivian Scanify AI</h4>
                    <p className="text-secondary mb-2" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        Kodivian Technologies introduced Scanify AI, an intelligent document processing and automation platform designed to automate invoice verification and three-way matching with SAP S/4HANA.
                    </p>
                    <p className="text-secondary mb-3" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        The solution covers the following key capabilities:
                    </p>

                    <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#faf5ff', borderLeft: '4px solid #6A057F' }}>
                        <h5 className="fw-bold mb-2" style={{ color: '#4a0559', fontSize: '1.1rem' }}>1. AI-Powered Invoice Data Extraction:</h5>
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            Upload supplier invoices in PDF, scanned PDF, image, and handwritten formats. Extract invoice header and line-item information using OCR and AI. Identify vendor details, invoice numbers, dates, PO numbers, quantities, and amounts.
                        </p>
                    </div>

                    <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#faf5ff', borderLeft: '4px solid #6A057F' }}>
                        <h5 className="fw-bold mb-2" style={{ color: '#4a0559', fontSize: '1.1rem' }}>2. SAP S/4HANA Integration:</h5>
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            Retrieve Purchase Order details directly from SAP. Retrieve Goods Receipt Note (GRN) information through APIs. Validate vendor and procurement information. Synchronize relevant SAP data for invoice verification.
                        </p>
                    </div>

                    <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#faf5ff', borderLeft: '4px solid #6A057F' }}>
                        <h5 className="fw-bold mb-2" style={{ color: '#4a0559', fontSize: '1.1rem' }}>3. Automated Three-Way Matching:</h5>
                        <p className="text-secondary mb-2" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            Scanify AI compares three critical business documents:
                        </p>
                        <ul className="ps-4 mb-2 text-secondary" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            <li>Supplier Invoice</li>
                            <li>Purchase Order (PO)</li>
                            <li>Goods Receipt Note (GRN)</li>
                        </ul>
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            The system validates quantities, unit prices, item descriptions, and matching tolerances to identify discrepancies and matching results.
                        </p>
                    </div>

                    <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#faf5ff', borderLeft: '4px solid #6A057F' }}>
                        <h5 className="fw-bold mb-2" style={{ color: '#4a0559', fontSize: '1.1rem' }}>4. Exception Management:</h5>
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            Identify quantity and price mismatches. Detect missing PO and GRN records. Display invoice, PO, and GRN details side by side. Enable users to review exceptions and track actions. Maintain an audit trail of user activities.
                        </p>
                    </div>

                    <div className="p-3 mb-3 rounded-3" style={{ backgroundColor: '#faf5ff', borderLeft: '4px solid #6A057F' }}>
                        <h5 className="fw-bold mb-2" style={{ color: '#4a0559', fontSize: '1.1rem' }}>5. Automated SAP Invoice Posting:</h5>
                        <p className="text-secondary mb-0" style={{ lineHeight: '1.7', fontSize: '1rem' }}>
                            Once invoices are reviewed and approved, the solution supports automated invoice posting to SAP S/4HANA, including posting status synchronization and SAP document reference tracking.
                        </p>
                    </div>
                </div>

                <div className="mb-4">
                    <h4 className="fw-bold text-dark mb-2" style={{ fontSize: '1.25rem' }}>Business Benefits:</h4>
                    <p className="text-secondary mb-2" style={{ lineHeight: '1.75', fontSize: '1.02rem' }}>
                        The proposed solution is designed to help Rassense achieve:
                    </p>
                    <ul className="ps-4 mb-3 text-secondary" style={{ lineHeight: '1.8', fontSize: '1.02rem' }}>
                        <li>Reduced manual invoice verification effort.</li>
                        <li>Improved invoice data extraction accuracy.</li>
                        <li>Faster Accounts Payable processing.</li>
                        <li>Consistent PO and GRN validation.</li>
                        <li>Early identification of invoice discrepancies.</li>
                        <li>Improved financial governance and audit visibility.</li>
                        <li>Streamlined invoice approval and posting workflows.</li>
                    </ul>
                </div>
            </div>
        ),
        description: `About the Client:
Rassense Private Limited is one of India's largest domestically owned food services and contract catering companies, delivering workplace dining solutions across corporate, industrial, healthcare, educational, and institutional sectors. With operations spanning across India and over 3,25,000 meals served daily, Rassense focuses on operational excellence, technology-driven processes, and high-quality service delivery.

The Challenge:
Managing large volumes of supplier invoices requires accurate verification against Purchase Orders (POs) and Goods Receipt Notes (GRNs).
Manual invoice verification can create operational challenges, including:
• Time-consuming invoice verification processes.
• Manual comparison of invoice, PO, and GRN details.
• Difficulty identifying quantity and pricing discrepancies.
• Delays in invoice approval and posting.
• Increased risk of duplicate invoices and data entry errors.
• Limited visibility into invoice processing status.

Rassense required an intelligent automation solution integrated with SAP S/4HANA to streamline its Accounts Payable operations.

The Solution: Kodivian Scanify AI
Kodivian Technologies introduced Scanify AI, an intelligent document processing and automation platform designed to automate invoice verification and three-way matching with SAP S/4HANA.
The solution covers the following key capabilities:

1. AI-Powered Invoice Data Extraction:
Upload supplier invoices in PDF, scanned PDF, image, and handwritten formats. Extract invoice header and line-item information using OCR and AI. Identify vendor details, invoice numbers, dates, PO numbers, quantities, and amounts.

2. SAP S/4HANA Integration:
Retrieve Purchase Order details directly from SAP. Retrieve Goods Receipt Note (GRN) information through APIs. Validate vendor and procurement information. Synchronize relevant SAP data for invoice verification.

3. Automated Three-Way Matching:
Scanify AI compares three critical business documents:
• Supplier Invoice
• Purchase Order (PO)
• Goods Receipt Note (GRN)
The system validates quantities, unit prices, item descriptions, and matching tolerances to identify discrepancies and matching results.

4. Exception Management:
Identify quantity and price mismatches. Detect missing PO and GRN records. Display invoice, PO, and GRN details side by side. Enable users to review exceptions and track actions. Maintain an audit trail of user activities.

5. Automated SAP Invoice Posting:
Once invoices are reviewed and approved, the solution supports automated invoice posting to SAP S/4HANA, including posting status synchronization and SAP document reference tracking.

Business Benefits:
The proposed solution is designed to help Rassense achieve:
• Reduced manual invoice verification effort.
• Improved invoice data extraction accuracy.
• Faster Accounts Payable processing.
• Consistent PO and GRN validation.
• Early identification of invoice discrepancies.
• Improved financial governance and audit visibility.
• Streamlined invoice approval and posting workflows.`,
        deliverables: [
            "AI-Powered Invoice Data Extraction: Automated extraction from PDF, scans, images, and handwritten invoices.",
            "SAP S/4HANA Live Integration: Direct API integration for real-time PO & GRN retrieval and validation.",
            "Automated Three-Way Matching: Algorithmic comparison of Supplier Invoice, PO, and GRN across quantities, rates, and tolerances.",
            "Intelligent Exception Management: Side-by-side comparison, mismatch flagging, and complete audit trail.",
            "Automated SAP Invoice Posting: Direct posting into SAP S/4HANA with synchronized document references.",
            "Enterprise Financial Governance: Significant reduction in cycle time and complete elimination of duplicate invoices."
        ],
        mainImage: rassenseBanner,
        photos: [
            rassenseBanner,
            rassenseLogo,
            scanifyLogo1
        ]
    },
    {
        id: "bahwan-cybertek-partnership",
        title: "Strategic Reseller Partnership: Kodivian Technologies & Bahwan Cybertek",
        subtitle: "Bahwan Cybertek is now an Authorized Reseller of Kodivian Scanify AI",
        date: "August 26, 2026",
        category: "Partnerships",
        summary: "Kodivian Technologies announces a strategic reseller partnership with Bahwan CyberTek to offer Scanify AI, helping enterprises globally accelerate digital transformation and automate document-intensive processes.",
        description: "We are delighted to announce a strategic reseller partnership between Kodivian Technologies and Bahwan CyberTek. Through this collaboration, Bahwan CyberTek will offer Kodivian Scanify AI, our intelligent document processing platform, to help enterprises accelerate digital transformation and automate document-intensive business processes.\n\nThis partnership combines Bahwan CyberTek’s global enterprise reach with Kodivian’s AI-driven document intelligence platform, enabling organizations to modernize finance, procurement, HR, legal, and operations with speed, accuracy, and confidence. We look forward to delivering innovative AI solutions that create measurable business value for enterprises across industries.",
        deliverables: [
            "AI-Powered Document Processing",
            "Intelligent Data Extraction",
            "Invoice & Document Digitization",
            "Workflow Automation",
            "ERP Integration (SAP, Oracle, Microsoft Dynamics & more)",
            "Fraud Detection & Compliance Checks",
            "High-Accuracy OCR powered by AI"
        ],
        mainImage: bctBanner,
        photos: [
            bctBanner,
            bctBan
        ]
    },
    {
        id: "cfo-event",
        title: "Kodivian Goes Gold : Empowering CFOs at the 45th CFO Summit 2026",
        subtitle: "Gold Partner",
        date: "June 12, 2026",
        category: "Events",
        summary: "As a Gold Partner at the 45th CFO Summit 2026, Kodivian Technologies showcased Scanify AI, our intelligent automation solution designed to streamline AP and AR processes through the power of AI.",
        description: "Kodivian Technologies was honored to participate as a Gold Partner at the 45th CFO Summit 2026, held on June 12 at GRT Grand, Chennai. The event brought together leading CFOs, finance professionals, and industry experts to explore the evolving role of technology in modern finance.\n\nAs part of the summit, Kodivian showcased Scanify AI, our intelligent automation solution built specifically for the CFO desk — designed to streamline Accounts Payable (AP) and Accounts Receivable (AR) processes through the power of AI. Attendees engaged with live demonstrations of how Scanify AI reduces manual effort, improves accuracy, and accelerates financial workflows for growing enterprises. The summit offered rich discussions on AI, automation, digital transformation, and the future of enterprise decision-making — themes that align closely with Kodivian's mission to help organizations modernize their finance operations through smart, scalable technology.\n\nWe're grateful for the meaningful conversations, new connections, and the opportunity to demonstrate how Kodivian's AI-powered solutions are helping businesses streamline operations and accelerate growth. We look forward to building stronger partnerships and driving innovation together in the finance ecosystem.",
        mainImage: svg_0070,
        photos: [
            svg_0070,
            svg_0001,
            svg_0002,
            svg_0003,
            svg_0004,
            svc0004,
            svg_0060,
            svg_0225,
            svg_0296,
            svg_0322,
            svg_0326
        ]
    },

    {
        id: "jk-fenner-case-study",
        title: "JK Fenner (India) Ltd. – AI-Powered Document Processing with Kodivian Scanify",
        subtitle: "Transforming Accounts Payable & Receivable Automation",
        date: "April 08, 2026",
        category: "Case Studies",
        summary:
            "Kodivian Technologies implemented Scanify for JK Fenner (India) Ltd. to automate Accounts Payable (AP) invoice and Accounts Receivable (AR) payment advice processing using AI-powered OCR, business rule validation, and structured document automation.",

        description:
            "Kodivian Technologies implemented Scanify for JK Fenner (India) Ltd. to automate the processing of Accounts Payable (AP) invoices and Accounts Receivable (AR) payment advice documents. The solution streamlines document ingestion, AI-powered OCR extraction, business rule validation, and structured data generation, reducing manual effort and improving operational efficiency.",

        deliverables: [
            "Automated document ingestion from Microsoft 365 mailboxes.",
            "AI-powered OCR extraction for Domestic Invoices, Import Invoices, AP Payment Advice, and AR Payment Advice.",
            "Intelligent document classification and extraction of header and line-item business fields.",
            "Configurable business rule validation for extracted data.",
            "Structured Excel and CSV output generation for downstream processing.",
            "Secure Document Management System (DMS) integration for document storage and retrieval.",
            "Microsoft OneDrive integration for automated output file delivery.",
            "Role-based user management with secure authentication.",
            "Email processing reports, audit logs, and operational dashboards for complete processing visibility.",
            "End-to-end document traceability with secure audit trails."
        ],

        mainImage: blogjkf,

        photos: [
            blogjkf,
            "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=600&auto=format&fit=crop"
        ]
    },
    {
        id: "scanify-analysis",
        title: "Scanify AI – Enterprise Intelligent Document Automation Analysis",
        subtitle: "Deep Dive into Layout-Aware OCR & Semantic Data Extraction",
        date: "June 25, 2026",
        category: "Case Studies",
        summary: "A comprehensive analysis of how Scanify AI uses layout-aware OCR pipelines, trained LLM extraction, and configurable business rules to automate enterprise document workflows with 99.5% accuracy.",
        description: "Scanify AI is Kodivian Technologies' signature Intelligent Document Processing (IDP) platform designed to automate the extraction of critical structured information from unstructured and semi-structured documents, such as supplier invoices, payment advice notes, purchase orders, bill of ladings, bank statements, contracts, and certificates. Using deep learning and advanced Optical Character Recognition (OCR), Scanify AI automatically extracts data with high accuracy, validates it using customizable business rules, and feeds it directly into downstream ERP systems like Microsoft Dynamics 365, SAP, NetSuite, and Sage X3.\n\nFrom ingestion to final storage, Scanify AI processes documents through a multi-stage pipeline:\n1. Intelligent Ingestion: Automatically imports files from emails (Microsoft 365/Gmail), local folders, or APIs.\n2. OCR and OCR-free Layout Analysis: Extracts spatial text and table grids, keeping the document context intact.\n3. Semantic Field Extraction: Uses layout transformers to isolate header details (Vendor, Date, Tax, Totals) and line items (Item Code, Description, Quantity, Unit Price) with over 99% accuracy.\n4. Business Rule Validation: Compares extracted data against purchase orders or vendor databases, flagging discrepancies.\n5. Automated Output & Integration: Syncs structured data directly with ERPs or exports standard formats (CSV, Excel, JSON).\n\nBy deploying Scanify AI, enterprises reduce document processing times by up to 85%, eliminate manual entry errors, and scale their accounts payable and receivable operations effortlessly without increasing headcount.",
        deliverables: [
            "AI-powered OCR and spatial document extraction.",
            "Multi-stage document parsing for invoices, purchase orders, and payment advice.",
            "Layout-aware semantic field mapping and line-item extraction.",
            "Dynamic business rule validation and three-way matching.",
            "Seamless integrations with top ERP systems (SAP, MS Dynamics, NetSuite).",
            "Automated document ingestion from various mailboxes and APIs.",
            "Interactive dashboard with real-time audit trails and discrepancy logs.",
            "Enterprise-grade security and role-based user management."
        ],
        mainImage: scanifyLogo1,
        photos: [
            scanifyLogo1,
            blogjkf
        ]
    }
];

const Blog = () => {
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [activeEvent, setActiveEvent] = useState(null);
    const [lightboxData, setLightboxData] = useState({ isOpen: false, currentIndex: 0, items: [] });
    const [pageIndex, setPageIndex] = useState(0);

    useEffect(() => {
        const handleHashChange = () => {
            if (window.location.hash === "#partnership-gallery") {
                setSelectedCategory("Partnership");
                setTimeout(() => {
                    const el = document.getElementById("moments-gallery");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 300);
            }
        };

        // Run once on mount
        handleHashChange();

        // Listen for hash changes if already on the page
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    // Filter categories for the main photo gallery
    const categories = ["All", "Diwali Celebration", "CFO Event", "Team", "Partnership"];

    const filteredPhotos = selectedCategory === "All"
        ? initialPhotos
        : initialPhotos.filter(photo => photo.category === selectedCategory);

    // Auto-pagination logic for 'All' category
    useEffect(() => {
        if (selectedCategory !== "All") {
            setPageIndex(0);
            return;
        }
        const interval = setInterval(() => {
            setPageIndex(prev => {
                const nextIndex = prev + 8;
                return nextIndex >= initialPhotos.length ? 0 : nextIndex;
            });
        }, 5000);
        return () => clearInterval(interval);
    }, [selectedCategory, initialPhotos.length]);

    const displayedPhotos = selectedCategory === "All"
        ? filteredPhotos.slice(pageIndex, pageIndex + 8)
        : filteredPhotos;

    // Open single event details popup modal
    const handleOpenEventModal = (event) => {
        setActiveEvent(event);
        document.body.style.overflow = "hidden"; // Disable scroll when modal is open
    };

    // Close single event details popup modal
    const handleCloseEventModal = () => {
        setActiveEvent(null);
        document.body.style.overflow = "unset";
    };

    // Open lightbox Zoom view with array of items
    const handleOpenLightbox = (itemsArray, startIndex) => {
        setLightboxData({ isOpen: true, currentIndex: startIndex, items: itemsArray });
    };

    // Close lightbox Zoom view
    const handleCloseLightbox = () => {
        setLightboxData({ isOpen: false, currentIndex: 0, items: [] });
    };

    const nextLightboxImage = (e) => {
        e.stopPropagation();
        setLightboxData(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex + 1) % prev.items.length
        }));
    };

    const prevLightboxImage = (e) => {
        e.stopPropagation();
        setLightboxData(prev => ({
            ...prev,
            currentIndex: (prev.currentIndex - 1 + prev.items.length) % prev.items.length
        }));
    };

    return (
        <div className="blog-page-wrapper">
            {/* Hero Section */}
            <section className="blog-hero-section">
                <Container>
                    <h1 className="blog-hero-title">Kodivian Life & Events</h1>
                    <p className="blog-hero-subtitle">
                        Explore our company events, team achievements, office culture, and technological milestones.
                    </p>
                </Container>
            </section>

            {/* Featured CFO Event Banner (Overlapping Layout) */}
            <Container className="mb-5">
                <Row className="justify-content-center">
                    <Col lg={11}>
                        <div className="featured-event-banner p-4 p-md-5">
                            <Row className="align-items-center">
                                <Col md={6} className="mb-4 mb-md-0">
                                    <div className="pe-md-4">
                                        <h2 className="display-6 fw-bold text-dark-purple mb-3">
                                            {eventsData[0].title}
                                        </h2>
                                        <p className="text-muted mb-2">
                                            <i className="bi bi-calendar-event me-2 text-primary-purple"></i>
                                            {eventsData[0].date} | <strong>{eventsData[0].subtitle}</strong>
                                        </p>
                                        <p className="lead fs-6 text-secondary mb-4">
                                            {eventsData[0].summary}
                                        </p>
                                        <Button
                                            variant="primary"
                                            className="btn-blog-detail px-4 py-2"
                                            onClick={() => handleOpenEventModal(eventsData[0])}
                                        >
                                            View Event Details & Gallery
                                        </Button>
                                    </div>
                                </Col>
                                <Col md={6}>
                                    <div className="position-relative overflow-hidden rounded-4" style={{ height: "320px", cursor: "pointer" }} onClick={() => handleOpenEventModal(eventsData[0])}>
                                        <img
                                            src={eventsData[0].mainImage}
                                            alt={eventsData[0].title}
                                            className={`w-100 h-100 event-img ${eventsData[0].id === "bahwan-cybertek-partnership" ? "object-fit-contain bg-white" : "object-fit-cover"}`}
                                            style={{ transition: "transform 0.4s ease" }}
                                        />
                                        <div className="position-absolute bottom-0 end-0 bg-dark text-white px-3 py-1 m-3 rounded-2 opacity-75">
                                            <i className="bi bi-images me-1"></i> {eventsData[0].photos.length} Photos
                                        </div>
                                    </div>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </Container>

            {/* Other Events Grid */}
            <Container className="py-5">
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-dark-purple">Corporate Events, Summits & Case Studies</h2>
                    <p className="text-muted">A glimpse of our enterprise partnerships, technological milestones, and corporate culture</p>
                </div>

                <Row className="g-4 justify-content-center">
                    {eventsData.slice(1).map(event => (
                        <Col md={6} lg={5} key={event.id}>
                            <Card className="event-card">
                                <div className="event-img-wrapper" onClick={() => handleOpenEventModal(event)}>
                                    <img src={event.mainImage} alt={event.title} className="event-img" />
                                    <div className="event-date-badge">{event.date}</div>
                                </div>
                                <Card.Body className="event-card-body d-flex flex-column">
                                    <h4 className="event-card-title">{event.title}</h4>
                                    <Card.Text className="event-card-desc flex-grow-1">
                                        {event.summary}
                                    </Card.Text>
                                    <div className="mt-auto">
                                        <Button
                                            variant="primary"
                                            className="btn-blog-detail w-100"
                                            onClick={() => handleOpenEventModal(event)}
                                        >
                                            Explore Event Details
                                        </Button>
                                    </div>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* General Filterable Photo Gallery */}
            <Container fluid className="py-5 bg-white mb-5" id="moments-gallery">
                <div className="text-center mb-5">
                    <h2 className="fw-bold text-dark-purple">Kodivian Moments Gallery</h2>
                    <p className="text-muted">High-resolution glimpses into our office lifestyle, celebrations, and conferences</p>
                </div>

                {/* Filter pill tabs */}
                <div className="filter-wrapper">
                    {categories.map(category => (
                        <button
                            key={category}
                            className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
                            onClick={() => setSelectedCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Photo Grid */}
                <Row className="g-4">
                    {displayedPhotos.map(photo => (
                        <Col sm={6} md={4} lg={3} key={photo.id}>
                            <div
                                className="gallery-item-wrapper"
                                onClick={() => handleOpenLightbox(
                                    filteredPhotos.map(p => ({ url: p.url, title: p.title, meta: `${p.category} | ${p.date}` })),
                                    filteredPhotos.findIndex(p => p.id === photo.id)
                                )}
                            >
                                <img
                                    src={photo.url}
                                    alt={photo.title}
                                    className="gallery-photo"
                                    loading="lazy"
                                />
                                <div className="gallery-overlay">
                                    <span className="gallery-category">{photo.category}</span>
                                    <h5 className="gallery-title">{photo.title}</h5>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Individual Event Detail Modal */}
            {activeEvent && (
                <div className="event-modal-backdrop" onClick={handleCloseEventModal}>
                    <div className="event-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="event-modal-close-btn" onClick={handleCloseEventModal}>
                            &times;
                        </button>

                        <div className="event-modal-header-img-new">
                            <img src={activeEvent.mainImage} alt={activeEvent.title} />
                        </div>

                        <div className="event-modal-body">
                            <div className="event-modal-header-info mb-4">
                                <div className="event-modal-meta-new mb-2">
                                    <span className="event-modal-date">
                                        <i className="bi bi-calendar3 me-1"></i> {activeEvent.date}
                                    </span>
                                    <span className="mx-2 text-muted">|</span>
                                    <span className="event-modal-category-badge">
                                        <i className="bi bi-bookmark-fill me-1"></i> {activeEvent.category}
                                    </span>
                                </div>
                                <h2 className="event-modal-title-new">{activeEvent.title}</h2>
                                {activeEvent.subtitle && (
                                    <p className="event-modal-subtitle-new text-muted">{activeEvent.subtitle}</p>
                                )}
                                <hr className="my-3" style={{ opacity: 0.15 }} />
                            </div>

                            {activeEvent.content ? (
                                <div className="mb-4">
                                    {activeEvent.content}
                                </div>
                            ) : (
                                <p className="event-modal-description">{activeEvent.description}</p>
                            )}

                            {activeEvent.deliverables && activeEvent.deliverables.length > 0 && (
                                <div className="event-modal-deliverables mb-4">
                                    <h4 className="event-modal-gallery-title">Key Deliverables & Features</h4>
                                    <ul className="list-unstyled ps-0">
                                        {activeEvent.deliverables.map((item, idx) => (
                                            <li key={idx} className="mb-2 d-flex align-items-start text-dark" style={{ fontSize: "1.05rem", lineHeight: "1.6" }}>
                                                <i className="bi bi-patch-check-fill text-primary-purple me-2 mt-1" style={{ fontSize: "1.1rem" }}></i>
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <h4 className="event-modal-gallery-title">Event Photo Album</h4>
                            <div className="event-modal-grid">
                                {activeEvent.photos.map((photoUrl, idx) => (
                                    <div
                                        key={idx}
                                        className="event-modal-grid-item"
                                        onClick={() => handleOpenLightbox(
                                            activeEvent.photos.map((url, i) => ({ url, title: `${activeEvent.title} - Photo ${i + 1}`, meta: `${activeEvent.category} | ${activeEvent.date}` })),
                                            idx
                                        )}
                                    >
                                        <img src={photoUrl} alt={`Event photo ${idx + 1}`} loading="lazy" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Full-Screen Lightbox Zoom View */}
            {lightboxData.isOpen && lightboxData.items.length > 0 && (
                <div className="lightbox-backdrop" onClick={handleCloseLightbox}>
                    <button className="lightbox-close-btn" onClick={handleCloseLightbox}>
                        &times;
                    </button>
                    {lightboxData.items.length > 1 && (
                        <>
                            <button className="lightbox-nav-btn lightbox-prev" onClick={prevLightboxImage}>
                                <i className="bi bi-chevron-left"></i>
                            </button>
                            <button className="lightbox-nav-btn lightbox-next" onClick={nextLightboxImage}>
                                <i className="bi bi-chevron-right"></i>
                            </button>
                        </>
                    )}
                    <div className="lightbox-img-wrapper" onClick={e => e.stopPropagation()}>
                        <img
                            src={lightboxData.items[lightboxData.currentIndex].url}
                            alt={lightboxData.items[lightboxData.currentIndex].title}
                            className="lightbox-img"
                        />
                    </div>
                    <div className="lightbox-caption">
                        {lightboxData.items[lightboxData.currentIndex].title}
                        {lightboxData.items[lightboxData.currentIndex].meta && (
                            <div className="lightbox-meta">{lightboxData.items[lightboxData.currentIndex].meta}</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Blog;
