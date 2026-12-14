# NML — Niti Mati Legal

An interactive, editorial multi-page static web application and client requirements specification for **NML — Niti Mati Legal** (Advocates & Legal Consultants, India), built in compliance with **Bar Council of India (BCI) Rule 36** standards.

---

## 🏛️ Brand & Aesthetic Framework
- **Theme**: Deep Navy & Antique Gold Glassmorphism (`#04060B`, `#070D19`, `#D4AF37`, `#F5F2EB`) with ambient legal motifs and particle canvas *(alongside the Editorial Parchment & Gold specification in `NML_Website_Requirements_and_Future_Roadmap.md`)*.
- **Typography**: *Cormorant Garamond* (Serif) & *Plus Jakarta Sans* (Sans-serif)
- **Brand Emblem**: Minimalist equilateral triangle enclosing fine Antique Gold scales of justice.

---

## 🌐 Multi-Page Architecture
1. **`index.html` — Home Overview**: Hero section with interactive cursor-tracking Scales of Justice physics, Four Pillars of Counsel, and Chamber Portal Directory.
2. **`triage.html` — Interactive Legal Matter Triage**: 3-step diagnostic wizard calculating procedural roadmaps, statutory acts, target jurisdiction posture, and documentation checklists with direct handoff to consultation booking.
3. **`practice-areas.html` — Practice Area Explorer**: Category-filterable split-screen dashboard exploring Corporate Advisory, Civil & Commercial Litigation, Arbitration, Real Estate & RERA, Contracts & Compliance, and Family Trusts & Testamentary Law.
4. **`readiness.html` — Litigation Readiness Score**: Interactive self-assessment calculator evaluating pre-litigation documentation preparedness (including Section 65B / BSA electronic records) with direct brief handoff.
5. **`philosophy.html` — Firm Philosophy & Heritage**: Sanskrit etymology of *Niti* (नीति) and *Mati* (मति), official brand emblem showcase, and pan-India court/tribunal jurisdictions.
6. **`engagement.html` — Engagement & Legal Perspectives**: 3-step chamber engagement protocol alongside informational Legal Perspectives statutory notes.
7. **`contact.html` — Chambers & Consultation Desk**: Principal Delhi NCR chamber details, consultation mode selector (In-Person / Virtual), time slot picker, and conflict-acknowledged inquiry form with automatic pre-filling from diagnostic tools.

---

## 📁 Repository Structure
```
├── index.html                                     # Home overview page
├── triage.html                                    # Interactive Matter Triage page
├── practice-areas.html                            # Split-screen Practice Explorer page
├── readiness.html                                 # Pre-Litigation Readiness Score page
├── philosophy.html                                # Philosophy, Etymology & Jurisdictions page
├── engagement.html                                # Engagement Protocol & Legal Perspectives page
├── contact.html                                   # Chambers & Appointment Desk page
├── css/
│   └── styles.css                                 # Shared luxury glassmorphism & animation styles
├── js/
│   ├── tailwind-config.js                         # Shared Tailwind theme configuration
│   └── app.js                                     # Shared interactive controllers & ambient canvas
├── nml_niti_mati_legal_demo_website.html          # Reference copy of the earlier demo website
├── NML_Website_Requirements_and_Future_Roadmap.md # Comprehensive client specification & future roadmap
├── server.js                                      # Local preview server
└── assets/
    └── nml_logo.jpg                               # Official NML brand logo
```

---

## 🚀 Local Preview
To preview locally with Node.js:
```bash
node server.js
```
Or with Python:
```bash
python -m http.server 3000
```
Then navigate to `http://localhost:3000` in any web browser.
