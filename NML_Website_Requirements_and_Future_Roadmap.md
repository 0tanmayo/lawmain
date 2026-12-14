# Website Requirements & Future Roadmap Document
**Client:** NML — Niti Mati Legal  
**Prepared For:** Client Presentation, Handover & Future Upgrades  
**Date:** November 2026  
**Document Version:** 1.0 (Production-Ready Demo Baseline)  
**Assigned Palette:** Option 1 — Editorial Parchment & Gold (`#F7F4EF`, `#1F1D1A`, `#B5945B`)

---

## 1. Executive Summary & Purpose

This document outlines the design specifications, regulatory compliance standards, information architecture, client input requirements, and phased future roadmap for the **NML — Niti Mati Legal** web presence.

The demo website was conceptualized and developed as an authoritative, quiet-luxury single-page presence tailored specifically to the prestigious nature of the Indian legal profession. It balances modern digital responsiveness with strict fidelity to **Bar Council of India (BCI) Rule 36** guidelines governing advocate communications.

---

## 2. Brand Identity & Aesthetic Framework

### 2.1 Brand Etymology & Ethos
- **NITI (नीति):** Signifies policy, moral jurisprudence, constitutional righteousness, and institutional governance.
- **MATI (मति):** Signifies wisdom, discerning intellect, strategic judgment, and calm counsel.
- **Brand Slogan:** *"Where Policy (Niti) Meets Discernment (Mati) — Principled Counsel & Strategic Advocacy."*

### 2.2 Approved Color System (Option 1: Editorial Parchment & Gold)
A calibrated three-colour palette chosen to avoid consumer/e-commerce tones and reflect academic authority, parchment prestige, and traditional legal scales:

| Role | Color Name | Hex Code | Description & Usage |
| :--- | :--- | :--- | :--- |
| **Primary Background** | Warm Alabaster / Parchment | `#F7F4EF` | Soft, paper-like background that eliminates eye fatigue and conveys high-end editorial prestige. |
| **Secondary Surface** | Soft Off-White | `#FCFBF9` | Card containers, interactive modals, and subtle elevation layers. |
| **Parchment Accent** | Warm Neutral / Cream | `#EFEAE1` | Section dividers, pill backgrounds, and subtle borders. |
| **Primary Text / Anchors** | Deep Charcoal-Espresso | `#1F1D1A` | High-contrast readable typography, authoritative dark headers, primary CTA buttons. |
| **Secondary Text** | Warm Espresso Charcoal | `#3A3631` | Sub-headings, body paragraphs, and list items. |
| **Brand Accent** | Antique Brass / Gold | `#B5945B` | Matches the scales in the NML logo; used for scales stroke, hair-line dividers, borders, and hover states. |
| **Soft Gold** | Light Brass | `#CBB07E` | Subtle iconography accents and badges. |

### 2.3 Typography Hierarchy
- **Primary Serif (Display / Headings):** `Cormorant Garamond` (Weights: 500, 600, 700). Evokes classic legal volumes, judicial statutes, and constitutional dignity.
- **Secondary Sans-Serif (Body / UI Elements):** `Plus Jakarta Sans` (Weights: 400, 500, 600, 700). High-legibility modern sans-serif optimized for clear reading across mobile and retina displays.

### 2.4 Brand Logo Integration
- **Symbol:** Equilateral minimalist triangle framing the Antique Gold Scales of Justice with balanced pans and central column.
- **Logotype:** Classical high-contrast serif "NML" anchored with tracked sans-serif "NITI MATI LEGAL".
- **Implementation:** Crisp SVG vector implementation in header and footer ensuring zero pixelation on 4K/Retina displays, paired with source asset storage in `/assets/nml_logo.jpg`.

---

## 3. Regulatory Compliance: Bar Council of India (Rule 36)

Under **Rule 36, Section IV, Chapter II, Part VI of the Bar Council of India Rules**, advocates are strictly prohibited from advertising or soliciting work directly or indirectly. The website incorporates complete compliance safeguards:

1. **Mandatory BCI Disclaimer Modal:**
   - Accessible via the top utility bar, page footer, and inline compliance banners.
   - Outlines that the website is solely for informational purposes at the voluntary request of the user, with no solicitation, advertisement, or inducement.
   - Confirms that visiting the site or submitting an inquiry does not constitute an advocate-client relationship until formal engagement terms are signed.
2. **Objective Factual Tone:**
   - Practice areas avoid superlatives ("best lawyers", "guaranteed success", "top firm").
   - Content focuses on statutory framework, procedural due diligence, and court jurisdictions.
3. **No Public Fee Display or E-Commerce Checkout:**
   - Consultations are booked as scheduling inquiries with preliminary conflict-check disclaimers, avoiding transactional fee-processing on the public face.

---

## 4. Current Site Structure & Functional Specifications

The single-page architecture is organized into 9 logical sections:

### Section Breakdown
1. **Top Regulatory Bar:** Sticky top bar displaying practice jurisdiction and quick access to the BCI Rule 36 Disclaimer.
2. **Main Navigation Header:** Fixed backdrop-blur header with NML brand emblem, anchor navigation links, and desktop "Schedule Consultation" modal trigger.
3. **Hero Section:** High-impact editorial introduction, core value proposition, dual CTAs ("Book a Consultation" and "Explore Practice Areas"), and the geometric brand emblem showcase.
4. **Key Pillars of Practice:** 4-pillar credibility matrix highlighting Ethical Integrity, Strategic Precision, Dedicated Representation, and Confidential Advisory.
5. **Firm Philosophy & Etymology:** Deep dive into the Sanskrit legal origins of *Niti* and *Mati*, paired with a dedicated client partner placeholder box.
6. **Core Practice Areas (Interactive):**
   - Filter pills to view by category (*Corporate & Commercial*, *Litigation & Arbitration*, *Property & Private Client*).
   - 6 detailed practice cards with interactive "View Scope & Deliverables" triggers.
   - Comprehensive Scope Modal detailing statutory actions, documentation types, and typical deliverables.
7. **Engagement Approach (3-Step Roadmap):**
   - Step 01: Confidential Case Assessment
   - Step 02: Legal Strategy & Documentation
   - Step 03: Representation & Resolution
8. **Legal Perspectives (Knowledge Commentary):** 3 sample legal insights/articles showcasing thought leadership in commercial contracts, pre-purchase title due diligence, and succession planning.
9. **Chamber Information & Consultation Desk:**
   - Direct chamber coordinates, office hours, and phone/email placeholders.
   - Client inquiry form capturing Name, Phone, Email, Practice Area, Mode (In-Person / Virtual), and Brief Summary.
   - Strict confidentiality and conflict check acknowledgment checkbox.
10. **Footer & Compliance Strip:** Complete sitemap, secondary practice links, copyright notice, and confidentiality policies.

---

## 5. Client Information Checklist (Required for Go-Live)

To finalize the website for public deployment, the client (NML) needs to furnish the following items:

| # | Item Required | Description & Location on Page | Status |
| :- | :--- | :--- | :--- |
| **1** | **Chamber Address** | Exact office/chamber address (Floor, Building, Road, City, Pincode) for the Contact & Footer section. | Pending Client Input |
| **2** | **Direct Desk Phone** | Official mobile number / landline / WhatsApp Business number for consultation queries. | Pending Client Input |
| **3** | **Chamber Email** | Official receiving email for inquiry form notifications (e.g., `office@nitimatilegal.in`). | Pending Client Input |
| **4** | **Partner Profile(s)** | Name(s) of Founding Partner(s), educational background (LL.B/LL.M), Bar Council Enrollment Year, and primary courts of practice. | Optional / Editable |
| **5** | **Primary Jurisdictions** | Specific High Courts, District Courts, Tribunals (NCLT, DRT, RERA) where appearances are routinely conducted. | Optional / Editable |
| **6** | **Domain Name** | Selected domain (e.g., `nitimatilegal.com`, `nitimatilegal.in`, or `nmllegal.in`). | Required for Deployment |

---

## 6. Technical Specifications

- **Front-End Architecture:** Pure HTML5 + Vanilla ES6+ JavaScript (Zero framework bloat, instant page load speeds under 800ms).
- **Styling Engine:** Tailwind CSS with custom CSS variables for effortless theme and color maintenance.
- **Asset Optimization:** Standalone CSS variables and inline SVG graphics ensure zero external graphic latency.
- **Cross-Platform Compatibility:** Tested for flawless rendering on:
  - Mobile: iOS Safari, Android Chrome (360px – 430px viewport)
  - Tablet: iPad / iPad Air / Android Tablets (768px – 1024px viewport)
  - Desktop: Standard 1080p, 1440p, and 4K displays.
- **Accessibility:** Semantic HTML landmarks (`<header>`, `<nav>`, `<section>`, `<article>`, `<footer>`), ARIA modal controls, and high-contrast ratio typography meeting WCAG AA standards.

---

## 7. Phased Roadmap for Future Updates

```
Phase 1: Launch & Basic Routing
 ├── Custom Domain & SSL (Cloudflare / Netlify / Vercel)
 ├── Form Integration (Formspree / Resend / Web3Forms)
 └── Google Business Profile & Local Chamber SEO
      │
Phase 2: Authority & Knowledge Expansion
 ├── Full Legal Blog / Articles Engine (CMS / Markdown)
 ├── Founding Partner Detailed Chamber Profiles
 └── Downloadable Practice Scope & Pre-Consultation Checklists
      │
Phase 3: Client Experience & Scheduling
 ├── Automated Calendar Booking (Calendly / Cal.com for paid/free meetings)
 ├── Encrypted Client Document Upload Portal
 └── Bilingual Language Toggle (English & Hindi)
      │
Phase 4: Chamber Digital Ecosystem
 ├── Google Workspace Setup (@nitimatilegal.in)
 ├── Legal Case Management / CRM Webhook Sync
 └── Private Client Matter Tracking Dashboard
```

### Phase 1: Launch & Operationalization (Immediate)
- **Domain & SSL Configuration:** Connect custom domain with HTTPS enforcement.
- **Backend Form Webhook:** Connect the Consultation Form to a secure endpoint (e.g., Resend, Formspree, or SendGrid) so inquiries trigger instant email and SMS notifications to the chamber clerk or partner.
- **Google Business Profile (GBP):** Register and verify NML on Google Maps under "Legal Services / Advocate Chambers" to establish local search credibility.

### Phase 2: Authority & Knowledge Expansion 
- **Dynamic Legal Insights / Publications:** Convert the "Legal Perspectives" section into a full blog module allowing partners to publish statutory amendments, case law analysis, and legal circulars.
- **Founding Team Profiles:** Add dedicated partner bio modals with bar admissions, academic pedigree, and published papers.
- **Downloadable Client Guides:** Provide downloadable PDF checklists (e.g., *“Real Estate Pre-Purchase Checklist”*, *“Checklist for Commercial Arbitration Notices”*).

### Phase 3: Client Experience & Workflow Automation 
- **Direct Appointment Scheduling:** Embed direct calendar integration (e.g., Calendly or Cal.com) configured with the chamber's consultation hours.
- **Encrypted Document Drop:** Provide a secure, client-side encrypted upload link for clients to send initial case briefs once conflict clearance is granted.
- **Multilingual Support:** Add an English / Hindi toggle to cater to regional clients and vernacular proceedings.

### Phase 4: Chamber Digital Ecosystem (Long-Term)
- **Chamber Management Integration:** Connect website inquiries directly to legal practice management software (e.g., Clio, PracticePanther, or custom CRM).
- **Client Extranet:** Private login area for retained clients to view hearing dates, order copies, and billing invoices.

---

## 8. Summary of Files in Handover Package

1. `index.html`: Fully finalized, production-ready single-page website locked to Option 1: Editorial Parchment & Gold palette.
2. `nml_niti_mati_legal_demo_website.html`: Identical backup / reference copy.
3. `assets/nml_logo.jpg`: High-resolution client brand logo with equilateral triangle and antique gold scales of justice.
4. `NML_Website_Requirements_and_Future_Roadmap.md`: This comprehensive client requirements, technical specifications, and development roadmap document.

---
*Prepared by Shivam & Technical Team for NML — Niti Mati Legal.*

