// =====================================================================
// NML — Niti Mati Legal | Shared Multi-Page Interactive Controllers
// =====================================================================

// 1. MATTER TRIAGE DATA & ENGINE
const triageData = {
    commercial: {
        title: "Commercial Contract Breach & Recovery Strategy",
        statute: "Governing Act: Commercial Courts Act, 2015 & Specific Relief Act",
        steps: [
            "Examine contract dispute escalation & pre-institution mediation clauses (Section 12A).",
            "Issue statutory Demand Notice stipulating 15-day cure period.",
            "File Commercial Suit or Summary Suit (Order XXXVII CPC) with interim asset preservation petition."
        ],
        docs: [
            "Executed Master Services / Supply Agreement and signed SOWs.",
            "Uncontested Invoices, Ledger Statements & Bank Remittance proofs.",
            "Email demand trails and default acknowledgment correspondences."
        ]
    },
    arbitration: {
        title: "Arbitration Invocation & Pre-Arbitral Injunction",
        statute: "Governing Act: Arbitration & Conciliation Act, 1996 (as amended)",
        steps: [
            "Scrutinize Arbitration Agreement seat, venue, and appointing authority mechanism.",
            "Issue Section 21 Notice of Invocation proposing independent Sole Arbitrator.",
            "File Section 9 Petition before Commercial Court / High Court for urgent interim preservation of assets."
        ],
        docs: [
            "Primary Agreement containing valid arbitration clause.",
            "Chronology of claims with quantum calculation and interest schedules.",
            "Prior statutory notices and written responses exchanged."
        ]
    },
    property: {
        title: "Real Estate Title Due Diligence & RERA Protection",
        statute: "Governing Act: Transfer of Property Act, 1882 & RERA, 2016",
        steps: [
            "Conduct 30-year forensic Title Search at Sub-Registrar records & mutation check.",
            "Draft comprehensive Title Due Diligence Search Report highlighting encumbrance risks.",
            "Represent in RERA complaints for delayed possession, refund, and statutory interest."
        ],
        docs: [
            "Chain of Title deeds, Patta/Khata extracts, and latest Non-Encumbrance Certificate (EC).",
            "Allotment Letter, Builder-Buyer Agreement (BBA), and payment receipts.",
            "Approved layout plans and municipal occupancy/completion certificates."
        ]
    },
    corporate: {
        title: "Corporate Governance & Shareholder Dispute",
        statute: "Governing Act: Companies Act, 2013 & NCLT Rules",
        steps: [
            "Audit Articles of Association (AoA) for pre-emption and drag/tag-along rights.",
            "Issue Board Requisition Notice for extraordinary general meeting scrutiny.",
            "Prepare Section 241/242 petition before NCLT for relief against oppression and mismanagement."
        ],
        docs: [
            "Shareholders' Agreement (SHA) and amended Articles of Association.",
            "Board Meeting minutes, AGM resolutions, and statutory MCA filings.",
            "Shareholding ledger and forensic capital audit reports."
        ]
    },
    testamentary: {
        title: "Testamentary Planning & Succession Certificates",
        statute: "Governing Act: Indian Succession Act, 1925",
        steps: [
            "Verify legal validity, attestation, and mental capacity of testator.",
            "Draft and file Petition for Grant of Probate or Letters of Administration with citation.",
            "Facilitate structured Family Settlement Deed (FSD) for peaceful asset distribution."
        ],
        docs: [
            "Original registered/unregistered Will with death certificate of testator.",
            "Schedule of movable and immovable assets with municipal valuations.",
            "List of legal heirs, NOC affidavits, and genealogical family tree."
        ]
    }
};

const stageNotes = {
    pre_litigation: "Pre-Litigation / Statutory Notice: Focus on limitation audit, formal demand notice, and Section 12A mediation eligibility.",
    urgent_stay: "Urgent Injunction / Interim Relief: Immediate filing posture under Order XXXIX Rules 1 & 2 CPC or Section 9 Arbitration Act.",
    pending_suit: "Ongoing Pleadings / Trial: Prioritize written statements, admission/denial of documents, and Section 65B/BSA electronic proof.",
    transactional: "Drafting / Due Diligence: Emphasize risk allocation, title verification, indemnity caps, and dispute-resolution clause calibration."
};

const forumNotes = {
    highcourt: "Forum Posture: High Court Original / Writ / Commercial Division",
    district: "Forum Posture: District & Commercial Courts",
    arbitral: "Forum Posture: Domestic Arbitral Tribunal / Sole Arbitrator",
    tribunal: "Forum Posture: Specialized Statutory Tribunal (NCLT / RERA / DRT)"
};

function runTriage() {
    const catEl = document.getElementById('triageCategory');
    if (!catEl) return;

    const cat = catEl.value;
    const stage = document.getElementById('triageStage')?.value || 'pre_litigation';
    const forum = document.getElementById('triageForum')?.value || 'highcourt';
    const data = triageData[cat] || triageData.commercial;

    document.getElementById('triageTitle').textContent = data.title;
    document.getElementById('triageStatuteBadge').textContent = data.statute;

    const contextEl = document.getElementById('triageContextNote');
    if (contextEl) {
        contextEl.textContent = `${forumNotes[forum] || ''} • ${stageNotes[stage] || ''}`;
    }

    const stepsEl = document.getElementById('triageSteps');
    stepsEl.innerHTML = '';
    data.steps.forEach(step => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2';
        const m=document.createElement('span');m.className='text-brass font-bold';m.textContent='✓';const t=document.createElement('span');t.textContent=step;li.append(m,t);
        stepsEl.appendChild(li);
    });

    const docsEl = document.getElementById('triageDocs');
    docsEl.innerHTML = '';
    data.docs.forEach(doc => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2';
        const m=document.createElement('span');m.className='text-brass-light font-bold';m.textContent='📄';const t=document.createElement('span');t.textContent=doc;li.append(m,t);
        docsEl.appendChild(li);
    });
}

function transferTriageToConsultation() {
    const catEl = document.getElementById('triageCategory');
    if (!catEl) return;

    const cat = catEl.value;
    const stageSelect = document.getElementById('triageStage');
    const forumSelect = document.getElementById('triageForum');
    const stageLabel = stageSelect ? stageSelect.options[stageSelect.selectedIndex].text : '';
    const forumLabel = forumSelect ? forumSelect.options[forumSelect.selectedIndex].text : '';
    const title = document.getElementById('triageTitle')?.textContent || '';

    const practiceMap = {
        commercial: 'litigation',
        property: 'realestate',
        arbitration: 'arbitration',
        corporate: 'corporate',
        testamentary: 'testamentary'
    };
    const mappedPractice = practiceMap[cat] || 'corporate';
    const brief = `Matter Diagnostic: ${title}\nStage: ${stageLabel}\nTarget Forum: ${forumLabel}\n(Initiated via Chamber Triage Tool)`;

    try {
        sessionStorage.setItem('nml_prefill', JSON.stringify({ practice: mappedPractice, brief }));
    } catch (_) {}

    const params = new URLSearchParams({ practice: mappedPractice, brief });
    window.location.href = `contact.html?${params.toString()}`;
}

// 2. INTERACTIVE PRACTICE EXPLORER DASHBOARD
const practiceData = {
    corporate: {
        group: "corporate-group",
        cat: "Corporate & Commercial",
        title: "Corporate Advisory & Governance",
        badge: "Transaction & Governance",
        desc: "We advise startups, boards, founders, and enterprises on governance, shareholder structuring, regulatory permissions, and strategic cross-border agreements under Indian commercial statutes.",
        statutes: ["Companies Act, 2013", "Indian Contract Act, 1872", "FEMA / RBI Regulations"],
        deliverables: [
            "Master Service Agreements, Share Subscription & Shareholders' Agreements (SSA/SHA)",
            "Corporate governance compliance audits and director advisory memos",
            "Joint venture agreements, secretarial opinions, and regulatory filings"
        ]
    },
    litigation: {
        group: "litigation-group",
        cat: "Disputes & Trial Practice",
        title: "Civil & Commercial Litigation",
        badge: "Courtroom Advocacy",
        desc: "Strategic trial and appellate courtroom advocacy covering recovery suits, injunctions, contractual breach, and commercial claims across District and High Courts.",
        statutes: ["Code of Civil Procedure, 1908 (CPC)", "Commercial Courts Act, 2015", "Specific Relief Act, 1963"],
        deliverables: [
            "Drafting of Plaints, Written Statements, Replication, and Interim Relief Petitions",
            "Pre-institution mediation and Section 12A commercial compliance",
            "Cross-examination strategy and evidence affidavit preparation"
        ]
    },
    arbitration: {
        group: "litigation-group",
        cat: "Alternative Dispute Resolution",
        title: "Dispute Resolution & Arbitration",
        badge: "Domestic & Institutional",
        desc: "Fast-track resolution of commercial conflicts through ad-hoc and institutional domestic arbitration, Section 9 interim reliefs, and award enforcement.",
        statutes: ["Arbitration & Conciliation Act, 1996", "DIAC / MCIA Institutional Rules"],
        deliverables: [
            "Section 21 Invocation notices and Section 11 arbitrator appointment petitions",
            "Statement of Claim, Statement of Defence, and Counterclaims",
            "Section 34 challenge petitions and Section 36 execution proceedings"
        ]
    },
    realestate: {
        group: "property-group",
        cat: "Property & Construction",
        title: "Real Estate Due Diligence & RERA",
        badge: "Property Law",
        desc: "Exhaustive legal verification and conveyance drafting for commercial and residential acquisitions, joint developments, and homebuyer protection.",
        statutes: ["Transfer of Property Act, 1882", "Real Estate (Regulation and Development) Act, 2016", "Registration Act, 1908"],
        deliverables: [
            "30-year forensic chain-of-title searches and formal Search Reports",
            "Drafting of Agreements to Sell, Sale Deeds, Lease Deeds, and JDAs",
            "RERA complaints for refund, structural defect, and possession default"
        ]
    },
    compliance: {
        group: "corporate-group",
        cat: "Statutory Drafting",
        title: "Contracts & Regulatory Compliance",
        badge: "Commercial Risk Allocation",
        desc: "Precision drafting designed to safeguard business assets, insulate against vendor defaults, and satisfy Indian statutory compliance mandates.",
        statutes: ["Indian Contract Act, 1872", "Information Technology Act, 2000", "DPDP Act, 2023"],
        deliverables: [
            "Master Services Agreements (MSA), NDAs, and Vendor Service Level Agreements",
            "Employment contracts, non-compete agreements, and HR handbooks",
            "Digital data protection and statutory risk allocation audits"
        ]
    },
    succession: {
        group: "property-group",
        cat: "Private Client & Family Law",
        title: "Family Trusts & Testamentary Law",
        badge: "Estate Preservation",
        desc: "Discreet and sensitive wealth transition counsel for families, including drafting of Wills, probate petitions, and family settlements.",
        statutes: ["Indian Succession Act, 1925", "Indian Trusts Act, 1882", "Hindu Succession Act, 1956"],
        deliverables: [
            "Drafting and registration of Wills, Codicils, and Private Family Trusts",
            "Applications for Grant of Probate and Letters of Administration",
            "Partition deeds and structured Family Settlement Arrangements (FSA)"
        ]
    }
};

let activePracticeKey = 'corporate';

function selectPractice(key, btnEl) {
    const targetBtn = btnEl || document.querySelector(`.practice-tab-btn[data-practice="${key}"]`);
    if (!targetBtn) return;

    activePracticeKey = key;

    document.querySelectorAll('.practice-tab-btn').forEach(btn => {
        btn.classList.remove('active', 'border-brass', 'bg-[#0E172A]/85', 'shadow-brass-sm');
        btn.classList.add('border-brass/20', 'bg-[#0A111F]/65');
        const catSpan = btn.querySelector('span');
        const arrowSpan = btn.lastElementChild;
        if (catSpan) { catSpan.classList.remove('text-brass-light'); catSpan.classList.add('text-parchment/60'); }
        if (arrowSpan) { arrowSpan.classList.remove('text-brass'); arrowSpan.classList.add('text-brass/50'); }
    });

    targetBtn.classList.add('active', 'border-brass', 'bg-[#0E172A]/85', 'shadow-brass-sm');
    targetBtn.classList.remove('border-brass/20', 'bg-[#0A111F]/65');
    const activeCat = targetBtn.querySelector('span');
    const activeArrow = targetBtn.lastElementChild;
    if (activeCat) { activeCat.classList.add('text-brass-light'); activeCat.classList.remove('text-parchment/60'); }
    if (activeArrow) { activeArrow.classList.add('text-brass'); activeArrow.classList.remove('text-brass/50'); }

    const item = practiceData[key];
    if (!item) return;

    document.getElementById('detailCategory').textContent = item.cat;
    document.getElementById('detailTitle').textContent = item.title;
    document.getElementById('detailBadge').textContent = item.badge;
    document.getElementById('detailDesc').textContent = item.desc;

    const statEl = document.getElementById('detailStatutes');
    statEl.innerHTML = '';
    item.statutes.forEach(st => {
        const s = document.createElement('span');
        s.className = 'px-2.5 py-1 rounded bg-navy-deep/80 border border-brass/25 text-xs font-medium text-parchment-light';
        s.textContent = st;
        statEl.appendChild(s);
    });

    const delEl = document.getElementById('detailDeliverables');
    delEl.innerHTML = '';
    item.deliverables.forEach(d => {
        const li = document.createElement('li');
        li.className = 'flex items-start gap-2.5';
        const m=document.createElement('span');m.className='text-brass font-bold';m.textContent='✓';const t=document.createElement('span');t.textContent=d;li.append(m,t);
        delEl.appendChild(li);
    });

    const inquiryLink = document.getElementById('practiceInquiryLink');
    if (inquiryLink) {
        const practiceMap = {
            corporate: 'corporate',
            litigation: 'litigation',
            arbitration: 'arbitration',
            realestate: 'realestate',
            compliance: 'contracts',
            succession: 'testamentary'
        };
        const mapped = practiceMap[key] || 'corporate';
        const params = new URLSearchParams({
            practice: mapped,
            brief: `Consultation Inquiry regarding ${item.title}`
        });
        inquiryLink.href = `contact.html?${params.toString()}`;
    }
}

function filterPracticeCategory(group, btnEl) {
    document.querySelectorAll('.practice-filter-btn').forEach(btn => {
        btn.classList.remove('bg-brass', 'text-navy-deep', 'border-brass');
        btn.classList.add('legal-glass-subtle', 'text-parchment/80', 'border-brass/25');
    });
    if (btnEl) {
        btnEl.classList.add('bg-brass', 'text-navy-deep', 'border-brass');
        btnEl.classList.remove('legal-glass-subtle', 'text-parchment/80', 'border-brass/25');
    }

    let firstVisibleBtn = null;
    let activeStillVisible = false;

    document.querySelectorAll('.practice-tab-btn').forEach(btn => {
        const btnGroup = btn.getAttribute('data-group');
        const show = group === 'all' || btnGroup === group;
        btn.classList.toggle('hidden', !show);
        if (show && !firstVisibleBtn) firstVisibleBtn = btn;
        if (show && btn.getAttribute('data-practice') === activePracticeKey) {
            activeStillVisible = true;
        }
    });

    if (!activeStillVisible && firstVisibleBtn) {
        selectPractice(firstVisibleBtn.getAttribute('data-practice'), firstVisibleBtn);
    }
}

// 3. DOCUMENTATION READINESS SCORE CALCULATOR
function calculateReadiness() {
    const checks = document.querySelectorAll('.readiness-check');
    if (!checks.length) return;

    let count = 0;
    checks.forEach(c => { if (c.checked) count++; });

    const percentage = Math.round((count / checks.length) * 100);
    const scoreEl = document.getElementById('readinessScore');
    if (scoreEl) scoreEl.textContent = `${percentage}%`;

    const barEl = document.getElementById('readinessProgressBar');
    if (barEl) barEl.style.width = `${percentage}%`;

    const commentary = document.getElementById('readinessCommentary');
    if (!commentary) return;

    if (percentage === 0) {
        commentary.textContent = "Select the items you have ready above to see your initial legal readiness status.";
    } else if (percentage <= 33) {
        commentary.textContent = "Preliminary Stage: Important statutory documents missing. Recommended: Conduct preliminary file discovery before issuing formal notices.";
    } else if (percentage <= 67) {
        commentary.textContent = "Substantial Standing: Core agreements ready. Needs electronic evidence validation (Sec 65B / BSA) and interest chronology.";
    } else {
        commentary.textContent = "High Preparedness: Documentation is ripe for legal notice or court institution. Chambers can prepare pleadings promptly.";
    }
}

function transferReadinessToConsultation() {
    const checks = document.querySelectorAll('.readiness-check');
    const readyItems = [];
    const missingItems = [];

    checks.forEach(c => {
        const labelText = c.closest('label')?.querySelector('span')?.textContent?.trim() || '';
        if (c.checked) readyItems.push(labelText);
        else missingItems.push(labelText);
    });

    const pct = checks.length ? Math.round((readyItems.length / checks.length) * 100) : 0;
    const brief = [
        `Pre-Litigation Readiness Self-Assessment: ${pct}% (${readyItems.length}/${checks.length} items ready)`,
        readyItems.length ? `Available: ${readyItems.join('; ')}` : 'Available: None selected yet',
        missingItems.length ? `Pending Vetting: ${missingItems.join('; ')}` : 'All standard checklist documents ready.'
    ].join('\n');

    try {
        sessionStorage.setItem('nml_prefill', JSON.stringify({ practice: 'litigation', brief }));
    } catch (_) {}

    const params = new URLSearchParams({ practice: 'litigation', brief });
    window.location.href = `contact.html?${params.toString()}`;
}

// 4. INTERACTIVE SCALES OF JUSTICE TILT PHYSICS
function initScalesPhysics() {
    const scalesBox = document.getElementById('interactiveScalesBox');
    const beamGroup = document.getElementById('dynamicBeamGroup');
    if (!scalesBox || !beamGroup) return;

    const handleMove = (clientX) => {
        const rect = scalesBox.getBoundingClientRect();
        if (!rect.width) return;
        const x = clientX - rect.left;
        const percent = Math.max(-0.5, Math.min(0.5, (x / rect.width) - 0.5));
        tipScales(percent * 22);
    };

    scalesBox.addEventListener('pointermove', (e) => {
        handleMove(e.clientX);
    });

    scalesBox.addEventListener('pointerleave', () => {
        tipScales(0);
    });
}

function tipScales(deg) {
    const beamGroup = document.getElementById('dynamicBeamGroup');
    const leftPan = document.getElementById('dynamicLeftPan');
    const rightPan = document.getElementById('dynamicRightPan');
    if (!beamGroup) return;
    beamGroup.style.transform = `rotate(${deg}deg)`;
    if (leftPan) leftPan.style.transform = `rotate(${-deg}deg)`;
    if (rightPan) rightPan.style.transform = `rotate(${-deg}deg)`;
}

// 5. APPOINTMENT TIME SLOT & MODE PICKER (CONTACT PAGE)
let chosenSlot = "Afternoon (03:00 PM)";
let chosenMode = "In-Person at Chambers";

function selectSlot(btn, slotText) {
    document.querySelectorAll('.slot-btn').forEach(b => {
        b.classList.remove('active', 'border-brass', 'bg-brass', 'text-navy-deep');
        b.classList.add('border-brass/25', 'text-parchment/85');
    });
    btn.classList.add('active', 'border-brass', 'bg-brass', 'text-navy-deep');
    btn.classList.remove('border-brass/25', 'text-parchment/85');
    chosenSlot = slotText;
}

function selectConsultMode(btn, modeText) {
    document.querySelectorAll('.mode-btn').forEach(b => {
        b.classList.remove('active', 'border-brass', 'bg-brass', 'text-navy-deep');
        b.classList.add('border-brass/25', 'text-parchment/85');
    });
    btn.classList.add('active', 'border-brass', 'bg-brass', 'text-navy-deep');
    btn.classList.remove('border-brass/25', 'text-parchment/85');
    chosenMode = modeText;
}

function prefillConsultationForm() {
    const formPractice = document.getElementById('formPractice');
    const formSummary = document.getElementById('formSummary');
    if (!formPractice && !formSummary) return;

    const params = new URLSearchParams(window.location.search);
    let practice = params.get('practice');
    let brief = params.get('brief');

    if (!practice && !brief) {
        try {
            const saved = sessionStorage.getItem('nml_prefill');
            if (saved) {
                const parsed = JSON.parse(saved);
                practice = parsed.practice;
                brief = parsed.brief;
                sessionStorage.removeItem('nml_prefill');
            }
        } catch (_) {}
    }

    if (practice && formPractice) {
        const validOption = Array.from(formPractice.options).some(opt => opt.value === practice);
        if (validOption) formPractice.value = practice;
    }

    if (brief && formSummary) {
        formSummary.value = String(brief).slice(0, 2000);
        const notice = document.getElementById('prefillNotice');
        if (notice) notice.classList.remove('hidden');
    }

    const mode = params.get('mode');
    if (mode === 'virtual') {
        const virtualBtn = Array.from(document.querySelectorAll('.mode-btn'))
            .find(btn => btn.textContent.toLowerCase().includes('virtual'));
        if (virtualBtn) selectConsultMode(virtualBtn, 'Virtual Video Conference');
    }
}

// 6. FORM HANDLERS
let formSubmitting = false;
function handleFormSubmit(e) {
    e.preventDefault();
    if (formSubmitting) return;
    const success = document.getElementById('formSuccessMessage');
    if (!success) return;
    const phoneEl = document.getElementById('formPhone');
    const digits = (phoneEl?.value || '').replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
        phoneEl?.setCustomValidity('Please enter a valid phone number.');
        phoneEl?.reportValidity();
        phoneEl?.setCustomValidity('');
        return;
    }
    formSubmitting = true;
    setTimeout(() => { formSubmitting = false; }, 3000);
    const name = (document.getElementById('formName')?.value?.trim() || 'Client').slice(0, 80);
    const email = (document.getElementById('formEmail')?.value?.trim() || '').slice(0, 120);
    const summary = (document.getElementById('formSummary')?.value?.trim() || '').slice(0, 2000);
    const practiceSelect = document.getElementById('formPractice');
    const domain = practiceSelect ? practiceSelect.options[practiceSelect.selectedIndex].text : '';
    const detailEl = document.getElementById('formSuccessDetails');
    if (detailEl) {
        detailEl.textContent = `Prepared for ${name} • ${domain} • ${chosenMode} • ${chosenSlot}.`;
    }
    const waLink = document.getElementById('formWhatsAppLink');
    if (waLink) {
        const text = `Hello Niti Mati Legal, I would like a consultation.\nName: ${name}\nPhone: ${phoneEl.value.trim()}\nEmail: ${email}\nService: ${domain}\nMode: ${chosenMode}\nPreferred slot: ${chosenSlot}\nMatter: ${summary}`;
        waLink.href = `https://wa.me/918860596613?text=${encodeURIComponent(text)}`;
    }
    success.classList.remove('hidden');
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function handleQuickModalSubmit(e) {
    e.preventDefault();
    const msg = document.getElementById('quickModalSuccess');
    if (msg) msg.classList.remove('hidden');
    setTimeout(() => {
        closeModal('consultModal');
        if (msg) msg.classList.add('hidden');
        e.target.reset();
    }, 1200);
}

// 7. LEGAL PERSPECTIVES BRIEF MODAL (ENGAGEMENT PAGE)
const perspectiveArticles = {
    mediation: {
        tag: "Commercial Litigation • Section 12A",
        title: "Pre-Institution Mediation Under Section 12A of the Commercial Courts Act, 2015",
        summary: "Mandatory pre-institution mediation requirements for non-urgent commercial suits and strategic considerations when seeking urgent interim relief.",
        points: [
            "Unless a commercial suit contemplates urgent interim relief (such as an immediate injunction or asset freeze under Order XXXIX CPC), exhausting pre-institution mediation under Section 12A is mandatory.",
            "Filing directly without demonstrating genuine urgency exposes a plaint to rejection under Order VII Rule 11 CPC.",
            "Chambers prepare a documented chronology of pre-suit demand notices and preservation risks prior to filing."
        ]
    },
    title: {
        tag: "Real Estate • Title & RERA",
        title: "30-Year Forensic Title Chain Verification Before Commercial & Residential Acquisitions",
        summary: "Key encumbrance, mutation, and RERA compliance checks required prior to executing an Agreement to Sell or Joint Development Agreement.",
        points: [
            "Trace uninterrupted conveyance deeds across at least 30 years via certified Sub-Registrar records alongside revenue mutation entries.",
            "Verify Non-Encumbrance Certificates (EC), prior mortgage charges (CERSAI/MCA), and litigation lis pendens notices.",
            "Cross-check sanctioned building plans, Occupancy Certificates, and RERA registration disclosures before releasing milestone tranches."
        ]
    },
    succession: {
        tag: "Private Client • Testamentary Law",
        title: "Structuring Wills, Probate Petitions & Family Settlement Arrangements",
        summary: "Preventing multi-generational estate disputes through clear attestation, asset schedules, and registered family instruments.",
        points: [
            "Ensure strict compliance with Section 63 of the Indian Succession Act, 1925—independent attesting witnesses and clear asset schedules.",
            "Assess jurisdictional probate requirements in Presidency towns versus optional registration across NCR and other states.",
            "Where consensus exists among legal heirs, structured Family Settlement Arrangements (FSA) preserve family harmony and clarify title."
        ]
    }
};

function openPerspectiveModal(key) {
    const article = perspectiveArticles[key];
    if (!article) return;

    const tagEl = document.getElementById('perspectiveModalTag');
    const titleEl = document.getElementById('perspectiveModalTitle');
    const summaryEl = document.getElementById('perspectiveModalSummary');
    const pointsEl = document.getElementById('perspectiveModalPoints');

    if (tagEl) tagEl.textContent = article.tag;
    if (titleEl) titleEl.textContent = article.title;
    if (summaryEl) summaryEl.textContent = article.summary;
    if (pointsEl) {
        pointsEl.innerHTML = '';
        article.points.forEach(pt => {
            const li = document.createElement('li');
            li.className = 'flex items-start gap-2.5';
            const m=document.createElement('span');m.className='text-brass font-bold';m.textContent='§';const t=document.createElement('span');t.textContent=pt;li.append(m,t);
            pointsEl.appendChild(li);
        });
    }

    openModal('perspectiveModal');
}

// 8. MODALS & NAVIGATION
let lastFocusedEl = null;

function openModal(id) {
    const m = document.getElementById(id);
    if (m) {
        lastFocusedEl = document.activeElement;
        m.classList.remove('hidden');
        m.classList.add('flex');
        document.body.style.overflow = 'hidden';
        const closeBtn = m.querySelector('button');
        if (closeBtn) closeBtn.focus();
    }
}

function closeModal(id) {
    const m = document.getElementById(id);
    if (m) {
        m.classList.add('hidden');
        m.classList.remove('flex');
        document.body.style.overflow = '';
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const btn = document.getElementById('mobileMenuBtn');
    const openIcon = document.getElementById('menuIconOpen');
    const closeIcon = document.getElementById('menuIconClose');
    if (!menu) return;

    const isHidden = menu.classList.toggle('hidden');
    if (openIcon) openIcon.classList.toggle('hidden');
    if (closeIcon) closeIcon.classList.toggle('hidden');
    if (btn) btn.setAttribute('aria-expanded', String(!isHidden));
}

window.addEventListener('click', (e) => {
    ['bciModal', 'consultModal', 'perspectiveModal', 'privacyModal', 'termsModal'].forEach(id => {
        const m = document.getElementById(id);
        if (m && e.target === m) closeModal(id);
    });
});

window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        ['bciModal', 'consultModal', 'perspectiveModal', 'privacyModal', 'termsModal'].forEach(id => {
            const m = document.getElementById(id);
            if (m && !m.classList.contains('hidden')) closeModal(id);
        });
    }
});

// 9. AMBIENT GOLDEN PARTICLES & PARALLAX CONTROLLER
function initLegalAmbientBackground() {
    const canvas = document.getElementById('legalParticlesCanvas');
    const parallaxLayer = document.getElementById('legalParallaxLayer');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    if (parallaxLayer) {
        let scrollTicking = false;
        const updateParallax = () => {
            scrollTicking = false;
            if (reducedMotion) {
                parallaxLayer.style.setProperty('--parallax-offset', '0px');
                return;
            }
            const offset = Math.max(-54, -window.scrollY * 0.038);
            parallaxLayer.style.setProperty('--parallax-offset', `${offset.toFixed(1)}px`);
        };

        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                scrollTicking = true;
                requestAnimationFrame(updateParallax);
            }
        }, { passive: true });
    }

    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    const getParticleCount = (w) => {
        if (w < 640) return 14;
        if (w < 1024) return 22;
        return 32;
    };

    const createParticle = () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.9 + Math.random() * 1.9,
        alpha: 0.14 + Math.random() * 0.34,
        vx: (Math.random() - 0.5) * 0.18,
        vy: -(0.12 + Math.random() * 0.24),
        phase: Math.random() * Math.PI * 2,
        glow: Math.random() > 0.65
    });

    const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const targetCount = getParticleCount(width);
        if (particles.length !== targetCount) {
            particles = Array.from({ length: targetCount }, createParticle);
        }
    };

    const renderFrame = (time) => {
        ctx.clearRect(0, 0, width, height);
        const t = time * 0.001;

        for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (!reducedMotion) {
                p.x += p.vx;
                p.y += p.vy;
                if (p.y < -12) { p.y = height + 12; p.x = Math.random() * width; }
                if (p.x < -12) p.x = width + 12;
                if (p.x > width + 12) p.x = -12;
            }

            const pulse = reducedMotion ? 1 : (0.78 + 0.22 * Math.sin(t * 1.2 + p.phase));
            const a = p.alpha * pulse;

            if (p.glow) {
                const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 4.5);
                grad.addColorStop(0, `rgba(231, 200, 104, ${a})`);
                grad.addColorStop(1, 'rgba(212, 175, 55, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius * 4.5, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = `rgba(212, 175, 55, ${Math.min(a + 0.12, 0.7)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
    };

    const loop = (time) => {
        if (document.hidden || reducedMotion) {
            rafId = null;
            return;
        }
        renderFrame(time);
        rafId = requestAnimationFrame(loop);
    };

    const startOrDrawStatic = () => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = null;
        if (reducedMotion) {
            renderFrame(0);
        } else if (!document.hidden) {
            rafId = requestAnimationFrame(loop);
        }
    };

    resizeCanvas();
    startOrDrawStatic();

    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            resizeCanvas();
            if (reducedMotion) renderFrame(0);
        }, 150);
    }, { passive: true });

    document.addEventListener('visibilitychange', () => {
        if (!document.hidden && !reducedMotion && !rafId) {
            rafId = requestAnimationFrame(loop);
        }
    });

    if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', (e) => {
            reducedMotion = e.matches;
            startOrDrawStatic();
        });
    }
}

// 10. 30-SECOND ONLINE CONSULTATION POP-UP NOTIFICATION
function initConsultationPopupNotice() {
    if (document.getElementById('consultationPopupNotice')) return;
    // Show at most once per browser session: if it was dismissed (or timed
    // out) on any page, do not show it again on other pages this session.
    try {
        if (sessionStorage.getItem('nmlConsultationPopupDismissed') === '1') return;
    } catch (e) { /* storage unavailable: fall through and show once */ }

    const DURATION_MS = 30000;
    let remainingSeconds = 30;
    let dismissed = false;

    const popup = document.createElement('aside');
    popup.id = 'consultationPopupNotice';
    popup.setAttribute('role', 'status');
    popup.setAttribute('aria-live', 'polite');
    popup.setAttribute('aria-label', 'Online Consultation Notice');
    popup.className = 'fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-50 sm:w-full sm:max-w-sm legal-glass-elevated rounded-2xl border border-brass/50 shadow-luxury-lg overflow-hidden transition-all duration-300 translate-y-4 opacity-0';

    const consultParams = new URLSearchParams({
        mode: 'virtual',
        brief: 'Requesting Phone / WhatsApp Consultation'
    });

    popup.innerHTML = `
        <div class="p-4 sm:p-5 space-y-3">
            <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-2 min-w-0">
                    <span class="w-2 h-2 rounded-full bg-brass pulse-dot flex-shrink-0"></span>
                    <span class="text-[10px] font-bold uppercase tracking-widest text-brass-light truncate">Online Chamber Consultation</span>
                </div>
                <div class="flex items-center gap-2 flex-shrink-0">
                    <span id="popupCountdownBadge" class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-brass/15 border border-brass/30 text-brass-light tabular-nums">30s</span>
                    <button type="button" id="popupCloseBtn" aria-label="Dismiss consultation notification" class="text-parchment/60 hover:text-parchment-light text-sm leading-none p-1 rounded focus:outline-none focus:ring-1 focus:ring-brass">✕</button>
                </div>
            </div>

            <div class="space-y-1">
                <div class="font-serif text-xl sm:text-2xl font-bold text-parchment-light leading-snug">
                    Phone / WhatsApp <span class="text-brass-light font-semibold">Consultation — All Days 9 AM–7 PM</span>
                </div>
                <p class="text-[11px] sm:text-xs text-parchment/75 leading-relaxed">
                    Message Niti Mati Legal on WhatsApp at 8860596613. Booking/payment confirmation is manual by UPI / QR where applicable.
                </p>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
                <a href="https://wa.me/918860596613" target="_blank" rel="noopener" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-brass hover:bg-brass-light text-navy-deep text-xs font-bold uppercase tracking-wider transition-colors shadow-brass-sm">
                    <span>WhatsApp Inquiry</span>
                    <span>→</span>
                </a>
                <button type="button" id="popupLaterBtn" class="text-[11px] font-medium text-parchment/65 hover:text-parchment-light underline underline-offset-4">
                    Dismiss
                </button>
            </div>
        </div>
        <div class="w-full h-1 bg-navy-deep/80">
            <div id="popupTimerBar" class="h-full bg-brass transition-all duration-1000 ease-linear" style="width: 100%;"></div>
        </div>
    `;

    document.body.appendChild(popup);

    requestAnimationFrame(() => {
        popup.classList.remove('translate-y-4', 'opacity-0');
        popup.classList.add('translate-y-0', 'opacity-100');
    });

    let intervalId = null;
    let timeoutId = null;

    const dismissPopup = () => {
        if (dismissed) return;
        dismissed = true;
        try { sessionStorage.setItem('nmlConsultationPopupDismissed', '1'); } catch (e) {}
        clearInterval(intervalId);
        clearTimeout(timeoutId);
        popup.classList.add('translate-y-4', 'opacity-0');
        setTimeout(() => popup.remove(), 320);
    };

    popup.querySelector('#popupCloseBtn')?.addEventListener('click', dismissPopup);
    popup.querySelector('#popupLaterBtn')?.addEventListener('click', dismissPopup);

    const countdownEl = popup.querySelector('#popupCountdownBadge');
    const barEl = popup.querySelector('#popupTimerBar');

    requestAnimationFrame(() => {
        if (barEl) barEl.style.width = `${((remainingSeconds - 1) / 30) * 100}%`;
    });

    intervalId = setInterval(() => {
        remainingSeconds -= 1;
        if (remainingSeconds <= 0) {
            dismissPopup();
            return;
        }
        if (countdownEl) countdownEl.textContent = `${remainingSeconds}s`;
        if (barEl) barEl.style.width = `${((remainingSeconds - 1) / 30) * 100}%`;
    }, 1000);

    timeoutId = setTimeout(dismissPopup, DURATION_MS);
}

// 11. PAGE INITIALIZATION
window.addEventListener('DOMContentLoaded', () => {
    initLegalAmbientBackground();
    initScalesPhysics();
    initConsultationPopupNotice();

    if (document.getElementById('triageCategory')) {
        runTriage();
    }

    if (document.querySelector('.practice-tab-btn')) {
        const params = new URLSearchParams(window.location.search);
        const requestedDomain = params.get('domain');
        const initialKey = requestedDomain && practiceData[requestedDomain] ? requestedDomain : 'corporate';
        selectPractice(initialKey);
    }

    if (document.querySelector('.readiness-check')) {
        calculateReadiness();
    }

    if (document.getElementById('contactForm')) {
        prefillConsultationForm();
    }
});
