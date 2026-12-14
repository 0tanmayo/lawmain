// =====================================================================
// NML — Niti Mati Legal | Shared Application Shell & Icon Registry (M1)
// =====================================================================

(function () {
    'use strict';

    const SIDEBAR_STORAGE_KEY = 'nml_sidebar_collapsed';

    // 1. PURE LUCIDE OUTLINE SVG REGISTRY (ZERO EMOJIS)
    const ICON_PATHS = {
        'layout-dashboard': '<rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/>',
        'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
        'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
        'clipboard-check': '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
        'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        'book-open': '<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>',
        'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/><path d="M16 18h.01"/>',
        'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
        'bell': '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
        'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
        'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
        'chevron-left': '<path d="m15 18-6-6 6-6"/>',
        'chevron-right': '<path d="m9 18 6-6-6-6"/>',
        'chevron-down': '<path d="m6 9 6 6 6-6"/>',
        'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'check': '<path d="M20 6 9 17l-5-5"/>',
        'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
        'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
        'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        'map-pin': '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
        'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
        'mail': '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
        'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        'shield-check': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
        'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
        'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        'folder-plus': '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
        'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
        'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
        'sparkles': '<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/>',
        'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
        'sliders-horizontal': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>',
        'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
        'info': '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
        'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
        'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/>',
        'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>'
    };

    function iconSvg(name, className) {
        const cls = className || 'w-4 h-4';
        const inner = ICON_PATHS[name] || ICON_PATHS['file-text'];
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${inner}</svg>`;
    }

    window.NMLIcons = {
        paths: ICON_PATHS,
        svg: iconSvg
    };

    // 2. STRICT 7-ROUTE CHAMBER NAVIGATION & SEARCH INDEX
    const NAV_ROUTES = [
        { id: 'index', href: 'index.html', label: 'Home Overview', icon: 'layout-dashboard', desc: 'Executive overview, court hearings, and portal directory' },
        { id: 'triage', href: 'triage.html', label: 'Matter Triage', icon: 'compass', desc: 'Interactive dispute category, stage, and forum roadmap' },
        { id: 'practice-areas', href: 'practice-areas.html', label: 'Practice Explorer', icon: 'briefcase', desc: 'Corporate, Litigation, Arbitration, Real Estate, Compliance, Succession' },
        { id: 'readiness', href: 'readiness.html', label: 'Readiness Score', icon: 'clipboard-check', desc: 'Pre-litigation document checklist & Sec 65B / BSA readiness' },
        { id: 'philosophy', href: 'philosophy.html', label: 'Philosophy & Ethos', icon: 'scale', desc: 'Niti & Mati jurisprudence and pan-India court reach' },
        { id: 'engagement', href: 'engagement.html', label: 'Engagement & Notes', icon: 'book-open', desc: '3-step chamber protocol and legal perspective briefings' },
        { id: 'contact', href: 'contact.html', label: 'Chambers & Desk', icon: 'calendar-days', desc: 'Principal chambers coordinates and appointment scheduling' }
    ];

    const SEARCH_ITEMS = [
        ...NAV_ROUTES.map(r => ({
            title: r.label,
            category: 'Chamber Route',
            href: r.href,
            icon: r.icon,
            keywords: `${r.label} ${r.desc}`
        })),
        { title: 'Corporate Advisory & Governance', category: 'Practice Domain', href: 'practice-areas.html?domain=corporate', icon: 'briefcase', keywords: 'companies act 2013 fema shareholders agreement governance' },
        { title: 'Civil & Commercial Litigation', category: 'Practice Domain', href: 'practice-areas.html?domain=litigation', icon: 'scale', keywords: 'cpc commercial courts act 2015 recovery injunction specific relief' },
        { title: 'Dispute Resolution & Arbitration', category: 'Practice Domain', href: 'practice-areas.html?domain=arbitration', icon: 'scale', keywords: 'arbitration conciliation act 1996 section 9 11 21 34 diac mcia' },
        { title: 'Real Estate Due Diligence & RERA', category: 'Practice Domain', href: 'practice-areas.html?domain=realestate', icon: 'map-pin', keywords: 'property title search rera 2016 sale deed builder buyer' },
        { title: 'Contracts & Regulatory Compliance', category: 'Practice Domain', href: 'practice-areas.html?domain=compliance', icon: 'file-text', keywords: 'msa nda dpdp act 2023 employment contract compliance' },
        { title: 'Family Trusts & Testamentary Law', category: 'Practice Domain', href: 'practice-areas.html?domain=succession', icon: 'users', keywords: 'will probate succession certificate family settlement trust' },
        { title: 'Section 12A Pre-Institution Mediation Note', category: 'Legal Perspective', href: 'engagement.html#perspectives', icon: 'book-open', keywords: 'mediation commercial courts section 12a order 7 rule 11' },
        { title: '30-Year Forensic Title Chain Briefing', category: 'Legal Perspective', href: 'engagement.html#perspectives', icon: 'book-open', keywords: 'title verification sub-registrar encumbrance cersai' },
        { title: 'Wills, Probate & Family Settlement Note', category: 'Legal Perspective', href: 'engagement.html#perspectives', icon: 'book-open', keywords: 'indian succession act section 63 probate' },
        { title: '30-Minute Online Consultation Desk', category: 'Consultation', href: 'contact.html?mode=virtual', icon: 'calendar-days', keywords: 'virtual video conference rs 500 online consultation slot' }
    ];

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // Compact NML Triangle + Scales Brand Emblem SVG (Midnight Navy & Champagne Gold)
    function brandEmblemSvg(className) {
        const cls = className || 'w-9 h-9';
        return `<svg viewBox="0 0 120 110" fill="none" xmlns="http://www.w3.org/2000/svg" class="${cls}" aria-hidden="true">
            <polygon points="60,8 112,98 8,98" stroke="#C5A46D" stroke-width="2.4" fill="#14243A"/>
            <line x1="60" y1="34" x2="60" y2="85" stroke="#C5A46D" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M57 34 C57 30, 60 27, 60 27 C60 27, 63 30, 63 34 Z" fill="#C5A46D"/>
            <ellipse cx="60" cy="85" rx="7" ry="1.8" stroke="#C5A46D" stroke-width="1.6" fill="#14243A"/>
            <path d="M49 88.5 H71" stroke="#C5A46D" stroke-width="2" stroke-linecap="round"/>
            <path d="M39 47 Q50 42 60 44 Q70 42 81 47" stroke="#C5A46D" stroke-width="2.1" fill="none" stroke-linecap="round"/>
            <circle cx="60" cy="44" r="2.2" fill="#C5A46D"/>
            <line x1="39" y1="47" x2="31" y2="71" stroke="#C5A46D" stroke-width="1.4"/>
            <line x1="39" y1="47" x2="47" y2="71" stroke="#C5A46D" stroke-width="1.4"/>
            <path d="M30 71 H48 C48 75.5 44 77.5 39 77.5 C34 77.5 30 75.5 30 71 Z" stroke="#C5A46D" stroke-width="1.6" fill="#263B50"/>
            <line x1="81" y1="47" x2="73" y2="71" stroke="#C5A46D" stroke-width="1.4"/>
            <line x1="81" y1="47" x2="89" y2="71" stroke="#C5A46D" stroke-width="1.4"/>
            <path d="M72 71 H90 C90 75.5 86 77.5 81 77.5 C76 77.5 72 75.5 72 71 Z" stroke="#C5A46D" stroke-width="1.6" fill="#263B50"/>
        </svg>`;
    }

    // 3. TOAST NOTIFICATION SYSTEM
    function ensureToastContainer() {
        let container = document.getElementById('toastContainer');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toastContainer';
            container.setAttribute('aria-live', 'polite');
            container.setAttribute('aria-atomic', 'false');
            container.className = 'fixed top-20 right-4 sm:right-6 z-[70] flex flex-col gap-2.5 w-[calc(100vw-2rem)] sm:w-96 pointer-events-none';
            document.body.appendChild(container);
        }
        return container;
    }

    window.showToast = function showToast(message, type) {
        const container = ensureToastContainer();
        const kind = type || 'info';

        const styles = {
            success: {
                border: 'border-semantic-success/50',
                badgeBg: 'bg-semantic-success-bg text-semantic-success-text',
                icon: 'check-circle-2'
            },
            warning: {
                border: 'border-semantic-warning/50',
                badgeBg: 'bg-semantic-warning-bg text-semantic-warning-text',
                icon: 'alert-triangle'
            },
            error: {
                border: 'border-semantic-error/50',
                badgeBg: 'bg-semantic-error-bg text-semantic-error-text',
                icon: 'alert-circle'
            },
            info: {
                border: 'border-gold/60',
                badgeBg: 'bg-gold-soft text-gold-text',
                icon: 'info'
            }
        };

        const cfg = styles[kind] || styles.info;
        const toast = document.createElement('div');
        toast.setAttribute('role', 'status');
        toast.className = `nml-toast pointer-events-auto bg-white border ${cfg.border} rounded-card shadow-elevated px-4 py-3 flex items-start gap-3 text-navy`;

        toast.innerHTML = `
            <span class="w-7 h-7 rounded-lg ${cfg.badgeBg} flex items-center justify-center flex-shrink-0 mt-0.5">
                ${iconSvg(cfg.icon, 'w-4 h-4')}
            </span>
            <div class="flex-1 min-w-0 text-xs sm:text-sm font-medium text-navy leading-snug pt-0.5">${escapeHtml(message)}</div>
            <button type="button" aria-label="Dismiss notification" class="text-muted hover:text-navy p-1 rounded transition-colors flex-shrink-0">
                ${iconSvg('x', 'w-4 h-4')}
            </button>
        `;

        let removed = false;
        const removeToast = () => {
            if (removed) return;
            removed = true;
            if (toast.parentNode) toast.parentNode.removeChild(toast);
        };

        toast.querySelector('button')?.addEventListener('click', removeToast);
        container.appendChild(toast);
        setTimeout(removeToast, 4400);
    };

    // 4. CONFIRMATION DIALOG HELPER
    let activeConfirmCallback = null;

    window.openConfirmDialog = function openConfirmDialog(options) {
        const opts = options || {};
        const dlg = document.getElementById('confirmDialog');
        if (!dlg) return;

        const titleEl = document.getElementById('confirmDialogTitle');
        const msgEl = document.getElementById('confirmDialogMessage');
        const confirmBtn = document.getElementById('confirmDialogConfirmBtn');

        if (titleEl) titleEl.textContent = opts.title || 'Confirm Action';
        if (msgEl) msgEl.textContent = opts.message || 'Please confirm whether you want to proceed.';
        if (confirmBtn) confirmBtn.textContent = opts.confirmLabel || 'Confirm';

        activeConfirmCallback = typeof opts.onConfirm === 'function' ? opts.onConfirm : null;

        if (typeof window.openModal === 'function') {
            window.openModal('confirmDialog');
        } else if (typeof dlg.showModal === 'function' && !dlg.open) {
            dlg.showModal();
        }
    };

    // 5. SINGLE-SOURCE SHELL MODALS (#bciModal, #consultModal, #confirmDialog)
    function mountGlobalModals() {
        if (!document.getElementById('bciModal')) {
            const bci = document.createElement('dialog');
            bci.id = 'bciModal';
            bci.setAttribute('aria-labelledby', 'bciModalTitle');
            bci.className = 'legal-dialog w-full max-w-xl';
            bci.innerHTML = `
                <div class="bg-white w-full rounded-modal overflow-hidden">
                    <div class="bg-navy text-white px-6 py-5 border-b border-navy-slate flex items-center justify-between gap-4">
                        <div>
                            <span class="text-[11px] font-semibold uppercase tracking-widest text-gold">Regulatory Compliance Notice</span>
                            <h3 id="bciModalTitle" class="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">Bar Council of India Disclaimer</h3>
                        </div>
                        <button type="button" onclick="closeModal('bciModal')" aria-label="Close disclaimer" class="text-white/75 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                            ${iconSvg('x', 'w-5 h-5')}
                        </button>
                    </div>
                    <div class="p-6 sm:p-8 space-y-4 text-xs sm:text-sm text-navy leading-relaxed bg-white">
                        <p>
                            Under the rules of the <strong>Bar Council of India (Rule 36)</strong>, advocates and legal practitioners are restricted from soliciting work or advertising in any media. By proceeding on this portal, the user voluntarily acknowledges:
                        </p>
                        <ul class="space-y-2.5 text-xs sm:text-sm text-muted-strong">
                            <li class="flex items-start gap-2.5">
                                <span class="text-gold-text mt-0.5 flex-shrink-0">${iconSvg('shield-check', 'w-4 h-4')}</span>
                                <span>There has been no advertisement, solicitation, invitation, or inducement from <strong>NML — Niti Mati Legal</strong> or its partners.</span>
                            </li>
                            <li class="flex items-start gap-2.5">
                                <span class="text-gold-text mt-0.5 flex-shrink-0">${iconSvg('check', 'w-4 h-4')}</span>
                                <span>The visitor accesses this portal solely to gain informational knowledge for personal reference.</span>
                            </li>
                            <li class="flex items-start gap-2.5">
                                <span class="text-gold-text mt-0.5 flex-shrink-0">${iconSvg('check', 'w-4 h-4')}</span>
                                <span>No transmission of data creates an advocate-client relationship until formal engagement terms and conflict checks are fulfilled.</span>
                            </li>
                            <li class="flex items-start gap-2.5">
                                <span class="text-gold-text mt-0.5 flex-shrink-0">${iconSvg('check', 'w-4 h-4')}</span>
                                <span>Materials provided herein should not be relied upon as formal legal counsel.</span>
                            </li>
                        </ul>
                        <div class="pt-4 border-t border-soft flex justify-end">
                            <button type="button" onclick="closeModal('bciModal')" class="nml-btn-primary px-6 py-2.5 text-xs sm:text-sm">
                                I Acknowledge &amp; Agree
                            </button>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(bci);
        }

        if (!document.getElementById('consultModal')) {
            const consult = document.createElement('dialog');
            consult.id = 'consultModal';
            consult.setAttribute('aria-labelledby', 'consultModalTitle');
            consult.className = 'legal-dialog w-full max-w-lg';
            consult.innerHTML = `
                <div class="bg-white w-full rounded-modal overflow-hidden">
                    <div class="bg-navy text-white px-6 py-5 border-b border-navy-slate flex items-center justify-between gap-4">
                        <div>
                            <span class="text-[11px] font-semibold uppercase tracking-widest text-gold">NML Chambers</span>
                            <h3 id="consultModalTitle" class="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">Schedule Legal Consultation</h3>
                        </div>
                        <button type="button" onclick="closeModal('consultModal')" aria-label="Close consultation modal" class="text-white/75 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                            ${iconSvg('x', 'w-5 h-5')}
                        </button>
                    </div>
                    <form onsubmit="handleQuickModalSubmit(event)" class="p-6 sm:p-8 space-y-4 bg-white">
                        <div>
                            <label for="quickModalName" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Your Name *</label>
                            <input id="quickModalName" type="text" required autocomplete="name" placeholder="Enter full name" class="nml-input px-3.5 py-2.5 text-sm">
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                                <label for="quickModalPhone" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Phone Number *</label>
                                <input id="quickModalPhone" type="tel" required autocomplete="tel" placeholder="+91 XXXXX XXXXX" class="nml-input px-3.5 py-2.5 text-sm">
                            </div>
                            <div>
                                <label for="quickModalEmail" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Email *</label>
                                <input id="quickModalEmail" type="email" required autocomplete="email" placeholder="you@domain.com" class="nml-input px-3.5 py-2.5 text-sm">
                            </div>
                        </div>
                        <div>
                            <label for="quickModalBrief" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Brief Inquiry *</label>
                            <textarea id="quickModalBrief" rows="3" required placeholder="Describe key legal context or required court timeline..." class="nml-input px-3.5 py-2.5 text-sm"></textarea>
                        </div>
                        <div id="quickModalSuccess" role="status" class="hidden p-3.5 rounded-lg bg-semantic-success-bg border border-semantic-success/40 text-semantic-success-text text-xs font-medium">
                            Consultation request received. Chambers will respond after preliminary conflict screening.
                        </div>
                        <div class="pt-3 border-t border-soft flex items-center justify-between gap-3">
                            <a href="contact.html" class="text-xs font-semibold text-gold-text hover:text-navy underline underline-offset-4 inline-flex items-center gap-1">
                                <span>Full Slot Picker</span>
                                ${iconSvg('arrow-right', 'w-3.5 h-3.5')}
                            </a>
                            <div class="flex items-center gap-2.5">
                                <button type="button" onclick="closeModal('consultModal')" class="nml-btn-secondary px-4 py-2 text-xs">Cancel</button>
                                <button type="submit" class="nml-btn-primary px-5 py-2 text-xs">Submit Request</button>
                            </div>
                        </div>
                    </form>
                </div>
            `;
            document.body.appendChild(consult);
        }

        if (!document.getElementById('confirmDialog')) {
            const confirmDlg = document.createElement('dialog');
            confirmDlg.id = 'confirmDialog';
            confirmDlg.setAttribute('aria-labelledby', 'confirmDialogTitle');
            confirmDlg.className = 'legal-dialog w-full max-w-md';
            confirmDlg.innerHTML = `
                <div class="bg-white w-full rounded-modal overflow-hidden">
                    <div class="px-6 py-5 border-b border-soft flex items-start justify-between gap-4">
                        <div class="flex items-start gap-3">
                            <span class="w-9 h-9 rounded-lg bg-semantic-warning-bg text-semantic-warning-text flex items-center justify-center flex-shrink-0">
                                ${iconSvg('alert-triangle', 'w-5 h-5')}
                            </span>
                            <div>
                                <h3 id="confirmDialogTitle" class="font-serif text-lg font-bold text-navy">Confirm Action</h3>
                                <p id="confirmDialogMessage" class="text-xs sm:text-sm text-muted mt-1 leading-relaxed">Are you sure you want to continue?</p>
                            </div>
                        </div>
                        <button type="button" id="confirmDialogCloseBtn" aria-label="Close confirmation dialog" class="text-muted hover:text-navy p-1 rounded-lg transition-colors">
                            ${iconSvg('x', 'w-4 h-4')}
                        </button>
                    </div>
                    <div class="px-6 py-4 bg-ivory flex items-center justify-end gap-2.5">
                        <button type="button" id="confirmDialogCancelBtn" class="nml-btn-secondary px-4 py-2 text-xs">Cancel</button>
                        <button type="button" id="confirmDialogConfirmBtn" class="nml-btn-primary px-4 py-2 text-xs">Confirm</button>
                    </div>
                </div>
            `;
            document.body.appendChild(confirmDlg);

            const closeConfirm = () => {
                activeConfirmCallback = null;
                if (typeof window.closeModal === 'function') {
                    window.closeModal('confirmDialog');
                } else if (confirmDlg.open) {
                    confirmDlg.close();
                }
            };

            document.getElementById('confirmDialogCloseBtn')?.addEventListener('click', closeConfirm);
            document.getElementById('confirmDialogCancelBtn')?.addEventListener('click', closeConfirm);
            document.getElementById('confirmDialogConfirmBtn')?.addEventListener('click', () => {
                const cb = activeConfirmCallback;
                closeConfirm();
                if (typeof cb === 'function') cb();
            });
        }

        ensureToastContainer();
    }

    // 6. SIDEBAR MOUNTING & STATE
    function getSavedSidebarCollapsed() {
        try {
            return localStorage.getItem(SIDEBAR_STORAGE_KEY) === '1';
        } catch (_) {
            return false;
        }
    }

    function applySidebarCollapsedState(collapsed) {
        if (window.innerWidth >= 1024) {
            document.body.classList.toggle('sidebar-collapsed', collapsed);
        } else {
            document.body.classList.remove('sidebar-collapsed');
        }
        const btn = document.getElementById('sidebarCollapseBtn');
        if (btn) {
            btn.setAttribute('aria-expanded', String(!collapsed));
            btn.setAttribute('aria-label', collapsed ? 'Expand sidebar navigation' : 'Collapse sidebar navigation');
            btn.innerHTML = iconSvg(collapsed ? 'chevron-right' : 'chevron-left', 'w-4 h-4');
        }
    }

    function mountSidebar() {
        const mount = document.getElementById('appSidebarMount');
        if (!mount) return;

        const currentPage = document.body.getAttribute('data-page') || 'index';
        const collapsed = getSavedSidebarCollapsed();

        const navHtml = NAV_ROUTES.map(route => {
            const isActive = route.id === currentPage;
            return `
                <a href="${route.href}"
                   ${isActive ? 'aria-current="page"' : ''}
                   title="${escapeHtml(route.label)}"
                   class="sidebar-nav-link group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                       isActive
                           ? 'bg-navy-slate text-white'
                           : 'text-white/75 hover:bg-navy-slate/65 hover:text-white'
                   }">
                    ${isActive ? '<span aria-hidden="true" class="absolute left-0 top-1.5 bottom-1.5 w-1 rounded-r bg-gold"></span>' : ''}
                    <span class="flex-shrink-0 ${isActive ? 'text-gold' : 'text-white/75 group-hover:text-gold'} transition-colors">
                        ${iconSvg(route.icon, 'w-[18px] h-[18px]')}
                    </span>
                    <span class="sidebar-label truncate">${escapeHtml(route.label)}</span>
                </a>
            `;
        }).join('');

        mount.innerHTML = `
            <div id="sidebarBackdrop" class="nml-sidebar-backdrop fixed inset-0 z-50 lg:hidden" aria-hidden="true"></div>
            <aside id="appSidebar" aria-label="Primary Chamber Navigation" class="nml-sidebar flex flex-col justify-between select-none">
                <div class="flex flex-col min-h-0 flex-1">
                    <div class="sidebar-brand-row h-16 px-4 border-b border-navy-slate flex items-center justify-between gap-2 flex-shrink-0">
                        <a href="index.html" class="flex items-center gap-3 min-w-0 focus:outline-none rounded-lg" aria-label="NML Niti Mati Legal Home">
                            ${brandEmblemSvg('w-9 h-9 flex-shrink-0')}
                            <div class="sidebar-brand-text min-w-0">
                                <div class="font-serif text-lg font-bold tracking-[0.14em] text-white leading-none">NML</div>
                                <div class="text-[10px] font-semibold tracking-[0.2em] text-gold uppercase mt-1 truncate">Niti Mati Legal</div>
                            </div>
                        </a>
                        <button type="button" id="sidebarCollapseBtn" class="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/75 hover:text-white hover:bg-navy-slate transition-colors flex-shrink-0" aria-label="Collapse sidebar navigation" aria-expanded="${String(!collapsed)}">
                            ${iconSvg(collapsed ? 'chevron-right' : 'chevron-left', 'w-4 h-4')}
                        </button>
                        <button type="button" id="sidebarMobileCloseBtn" class="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-lg text-white/75 hover:text-white hover:bg-navy-slate transition-colors flex-shrink-0" aria-label="Close navigation drawer">
                            ${iconSvg('x', 'w-4 h-4')}
                        </button>
                    </div>

                    <div class="px-3 py-4 flex-1 overflow-y-auto space-y-6">
                        <div>
                            <div class="sidebar-section-label px-3 mb-2 text-[11px] font-semibold uppercase tracking-widest text-white/60">
                                Chamber Modules
                            </div>
                            <nav aria-label="Chamber Routes" class="space-y-1">
                                ${navHtml}
                            </nav>
                        </div>

                        <div class="sidebar-section-label px-3 pt-4 border-t border-navy-slate">
                            <div class="p-3 rounded-lg bg-navy-slate/60 border border-white/10 space-y-2">
                                <div class="flex items-center gap-2 text-xs font-semibold text-gold">
                                    ${iconSvg('shield-check', 'w-4 h-4 flex-shrink-0')}
                                    <span>BCI Rule 36 Portal</span>
                                </div>
                                <p class="text-xs text-white/75 leading-relaxed">
                                    Delhi NCR &amp; Pan-India Chambers. Conflict-screened appointments only.
                                </p>
                                <button type="button" id="sidebarBciNoticeBtn" class="text-xs font-semibold text-gold hover:text-white underline underline-offset-4 transition-colors">
                                    Read Compliance Notice
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="p-3 border-t border-navy-slate flex-shrink-0 space-y-2">
                    <div class="sidebar-footer-actions flex items-center gap-3 px-2 py-1.5">
                        <div class="w-8 h-8 rounded-full bg-navy-slate border border-gold/40 flex items-center justify-center text-gold flex-shrink-0">
                            ${iconSvg('user', 'w-4 h-4')}
                        </div>
                        <div class="sidebar-footer-text min-w-0 flex-1">
                            <div class="text-xs font-semibold text-white truncate">Advocate Desk</div>
                            <div class="text-[11px] text-white/65 truncate">Delhi NCR Chambers</div>
                        </div>
                        <button type="button" id="sidebarResetSessionBtn" title="Reset Session Draft" aria-label="Reset session draft" class="sidebar-footer-text p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-navy-slate transition-colors">
                            ${iconSvg('log-out', 'w-4 h-4')}
                        </button>
                    </div>
                </div>
            </aside>
        `;

        applySidebarCollapsedState(collapsed);
        syncSidebarAriaHidden();

        document.getElementById('sidebarCollapseBtn')?.addEventListener('click', () => {
            window.NMLShell.toggleSidebarCollapse();
        });
        document.getElementById('sidebarMobileCloseBtn')?.addEventListener('click', () => {
            window.NMLShell.toggleMobileDrawer(false);
        });
        document.getElementById('sidebarBackdrop')?.addEventListener('click', () => {
            window.NMLShell.toggleMobileDrawer(false);
        });
        document.getElementById('sidebarBciNoticeBtn')?.addEventListener('click', (e) => {
            const sidebar = document.getElementById('appSidebar');
            if (window.innerWidth < 1024 && sidebar?.classList.contains('is-mobile-open')) {
                window.NMLShell.toggleMobileDrawer(false);
                document.getElementById('mobileMenuBtn')?.focus();
            } else {
                e.currentTarget?.focus();
            }
            if (typeof window.openModal === 'function') {
                window.openModal('bciModal');
            } else {
                document.getElementById('bciModal')?.showModal?.();
            }
        });
        document.getElementById('sidebarResetSessionBtn')?.addEventListener('click', () => {
            promptResetSessionDraft();
        });
    }

    // 7. TOPBAR MOUNTING & INTERACTIONS (SEARCH, NOTIFICATIONS, QUICK ACTIONS, PROFILE)
    function getSessionStateSummary() {
        let prefill = null;
        let activities = [];
        let promoDismissed = false;
        try {
            const rawPrefill = sessionStorage.getItem('nml_prefill');
            if (rawPrefill) prefill = JSON.parse(rawPrefill);
        } catch (_) {}
        try {
            const rawAct = sessionStorage.getItem('nml_recent_activity');
            if (rawAct) {
                const parsed = JSON.parse(rawAct);
                if (Array.isArray(parsed)) activities = parsed;
            }
        } catch (_) {}
        try {
            promoDismissed = sessionStorage.getItem('nml_consult_promo_dismissed') === '1';
        } catch (_) {}
        return { prefill, activities, promoDismissed };
    }

    function promptResetSessionDraft() {
        window.NMLShell.closeAllPopovers();
        const sidebar = document.getElementById('appSidebar');
        if (window.innerWidth < 1024 && sidebar?.classList.contains('is-mobile-open')) {
            window.NMLShell.toggleMobileDrawer(false);
            document.getElementById('mobileMenuBtn')?.focus();
        }
        window.openConfirmDialog({
            title: 'Reset Session Draft',
            message: 'This clears any saved diagnostic brief, consultation draft, and recent session activity stored in this browser.',
            confirmLabel: 'Reset Session',
            onConfirm: () => {
                try {
                    sessionStorage.removeItem('nml_prefill');
                    sessionStorage.removeItem('nml_recent_activity');
                    sessionStorage.removeItem('nml_consult_promo_started_at');
                    sessionStorage.removeItem('nml_consult_promo_dismissed');
                } catch (_) {}
                renderNotificationItems();
                window.dispatchEvent(new CustomEvent('nml:session-reset'));
                window.showToast('Session drafts and consultation state cleared.', 'success');
            }
        });
    }

    function renderNotificationItems() {
        const listEl = document.getElementById('notifPopoverList');
        const badgeEl = document.getElementById('notifUnreadDot');
        if (!listEl) return;

        const { prefill, activities } = getSessionStateSummary();
        const hasDraft = Boolean(prefill && (prefill.brief || prefill.practice)) || activities.length > 0;

        if (badgeEl) {
            badgeEl.classList.toggle('hidden', !hasDraft);
        }

        const items = [];

        if (prefill && (prefill.brief || prefill.practice)) {
            items.push(`
                <a href="contact.html" class="block p-3 rounded-lg bg-gold-soft/70 border border-gold/40 hover:border-gold transition-colors">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-semibold text-navy">Saved Diagnostic Brief Ready</span>
                        <span class="nml-badge nml-badge-success">Live Session</span>
                    </div>
                    <p class="text-xs text-muted-strong mt-1 line-clamp-2">${escapeHtml(prefill.brief || prefill.practice)}</p>
                </a>
            `);
        }

        if (activities.length > 0) {
            const latest = activities[0];
            items.push(`
                <div class="p-3 rounded-lg bg-ivory border border-soft">
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-semibold text-navy">${escapeHtml(latest.title || 'Recent Session Action')}</span>
                        <span class="nml-badge nml-badge-neutral">Session</span>
                    </div>
                    <p class="text-xs text-muted mt-1">${escapeHtml(latest.detail || 'Recorded in current browser session.')}</p>
                </div>
            `);
        }

        if (!hasDraft) {
            items.push(`
                <div class="p-3 rounded-lg bg-ivory border border-soft flex items-start gap-2.5">
                    <span class="text-muted mt-0.5 flex-shrink-0">${iconSvg('info', 'w-4 h-4')}</span>
                    <div>
                        <div class="text-xs font-semibold text-navy">No Active Session Drafts</div>
                        <p class="text-xs text-muted mt-0.5">Use Matter Triage or Readiness Score to prepare a pre-filled chamber brief.</p>
                    </div>
                </div>
            `);
        }

        items.push(`
            <div class="p-3 rounded-lg bg-white border border-soft">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-navy">BCI Rule 36 Compliance</span>
                    <span class="nml-badge nml-badge-neutral">Regulatory</span>
                </div>
                <p class="text-xs text-muted mt-1">Appointments are confirmed only after preliminary conflict screening.</p>
                <button type="button" onclick="window.NMLShell.openModalFromPopover('notifBtn', 'bciModal');" class="mt-1.5 text-xs font-semibold text-gold-text hover:text-navy underline underline-offset-4">
                    View Notice
                </button>
            </div>
        `);

        items.push(`
            <a href="contact.html?mode=virtual" class="block p-3 rounded-lg bg-white border border-soft hover:border-gold transition-colors">
                <div class="flex items-center justify-between gap-2">
                    <span class="text-xs font-semibold text-navy">30-Min Virtual Consultation</span>
                    <span class="nml-badge nml-badge-warning">Sample Notice</span>
                </div>
                <p class="text-xs text-muted mt-1">Preliminary video conference desk • Prior conflict clearance required.</p>
            </a>
        `);

        listEl.innerHTML = items.join('');
    }

    function renderSearchResults(query) {
        const resultsEl = document.getElementById('globalSearchResults');
        if (!resultsEl) return;

        const q = (query || '').trim().toLowerCase();
        if (!q) {
            resultsEl.classList.add('hidden');
            resultsEl.innerHTML = '';
            return;
        }

        const matches = SEARCH_ITEMS.filter(item =>
            item.title.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q) ||
            item.keywords.toLowerCase().includes(q)
        ).slice(0, 7);

        if (matches.length === 0) {
            resultsEl.innerHTML = `
                <div class="p-4 text-center space-y-1.5">
                    <div class="text-xs font-semibold text-navy">No matching modules or domains</div>
                    <p class="text-xs text-muted">Try searching "Arbitration", "Triage", "Readiness", "RERA", or "Chambers".</p>
                </div>
            `;
        } else {
            resultsEl.innerHTML = `
                <div class="py-1.5">
                    ${matches.map(item => `
                        <a href="${item.href}" class="flex items-center justify-between gap-3 px-3.5 py-2.5 hover:bg-ivory transition-colors">
                            <div class="flex items-center gap-2.5 min-w-0">
                                <span class="text-gold-text flex-shrink-0">${iconSvg(item.icon, 'w-4 h-4')}</span>
                                <div class="min-w-0">
                                    <div class="text-xs font-semibold text-navy truncate">${escapeHtml(item.title)}</div>
                                    <div class="text-[11px] text-muted-strong truncate">${escapeHtml(item.category)}</div>
                                </div>
                            </div>
                            <span class="text-muted flex-shrink-0">${iconSvg('arrow-right', 'w-3.5 h-3.5')}</span>
                        </a>
                    `).join('')}
                </div>
            `;
        }

        resultsEl.classList.remove('hidden');
    }

    function mountTopbar() {
        const mount = document.getElementById('appTopbarMount');
        if (!mount) return;

        const pageTitle = document.body.getAttribute('data-page-title') || 'Executive Overview';
        const breadcrumb = document.body.getAttribute('data-breadcrumb') || pageTitle;
        const currentPage = document.body.getAttribute('data-page') || 'index';

        const breadcrumbHtml = currentPage === 'index'
            ? `<span class="text-white/70">Chamber Portal</span>`
            : `<a href="index.html" class="text-white/70 hover:text-white transition-colors">Home</a>
               <span aria-hidden="true" class="text-white/40">/</span>
               <span class="text-gold font-medium truncate">${escapeHtml(breadcrumb)}</span>`;

        mount.innerHTML = `
            <header id="appTopbar" class="sticky top-0 z-30 h-16 bg-navy text-white border-b border-navy-slate px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                    <button type="button" id="mobileMenuBtn" aria-expanded="false" aria-controls="appSidebar" aria-label="Open navigation menu" class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-navy-slate/70 text-white hover:bg-navy-slate transition-colors flex-shrink-0">
                        ${iconSvg('menu', 'w-5 h-5')}
                    </button>
                    <div class="min-w-0">
                        <span id="topbarPageTitle" class="block text-sm sm:text-base font-semibold text-white truncate leading-tight">${escapeHtml(pageTitle)}</span>
                        <nav aria-label="Breadcrumb" class="hidden sm:flex items-center gap-1.5 text-xs leading-tight mt-0.5">
                            ${breadcrumbHtml}
                        </nav>
                    </div>
                </div>

                <div class="flex items-center gap-2 sm:gap-3 flex-shrink-0">
                    <div class="relative hidden md:block w-56 lg:w-72" id="globalSearchWrapper">
                        <label for="globalSearchInput" class="sr-only">Search chamber modules and practice domains</label>
                        <span class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-white/60">
                            ${iconSvg('search', 'w-4 h-4')}
                        </span>
                        <input id="globalSearchInput" type="search" autocomplete="off" placeholder="Search tools, domains, acts..." class="w-full pl-9 pr-3 py-1.5 rounded-lg bg-navy-slate border border-white/15 text-xs text-white placeholder:text-white/60 focus:outline-none focus:border-gold">
                        <div id="globalSearchResults" role="region" aria-label="Global search results" class="hidden absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white border border-soft rounded-card shadow-elevated overflow-hidden z-50 text-navy"></div>
                    </div>

                    <div class="relative" data-popover-container>
                        <button type="button" id="notifBtn" aria-expanded="false" aria-controls="notifPopover" aria-label="Chamber notifications" class="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-navy-slate/80 hover:bg-navy-slate border border-white/15 text-white transition-colors">
                            ${iconSvg('bell', 'w-4 h-4')}
                            <span id="notifUnreadDot" class="hidden absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold"></span>
                        </button>
                        <div id="notifPopover" role="region" aria-label="Chamber notifications" class="hidden fixed left-4 right-4 top-[4.25rem] w-auto sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-96 bg-white border border-soft rounded-card shadow-elevated overflow-hidden z-50 text-navy">
                            <div class="px-4 py-3 border-b border-soft flex items-center justify-between">
                                <span class="text-xs font-semibold uppercase tracking-wider text-navy">Chamber Notices</span>
                                <span class="text-[11px] text-muted-strong font-medium">Session &amp; Regulatory</span>
                            </div>
                            <div id="notifPopoverList" class="p-3 space-y-2.5 max-h-80 overflow-y-auto"></div>
                        </div>
                    </div>

                    <div class="relative" data-popover-container>
                        <button type="button" id="quickActionBtn" aria-expanded="false" aria-controls="quickActionMenu" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gold hover:bg-[#B6935A] text-navy text-xs font-semibold transition-colors">
                            ${iconSvg('plus', 'w-4 h-4')}
                            <span class="hidden sm:inline">Quick Action</span>
                        </button>
                        <div id="quickActionMenu" role="menu" aria-label="Quick actions" class="hidden fixed left-4 right-4 top-[4.25rem] w-auto sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-60 bg-white border border-soft rounded-card shadow-elevated py-1.5 z-50 text-navy">
                            <a href="triage.html" role="menuitem" class="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                <span class="text-gold-text">${iconSvg('compass', 'w-4 h-4')}</span>
                                <span>Start Matter Triage</span>
                            </a>
                            <a href="readiness.html" role="menuitem" class="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                <span class="text-gold-text">${iconSvg('clipboard-check', 'w-4 h-4')}</span>
                                <span>Check Readiness Score</span>
                            </a>
                            <button type="button" role="menuitem" onclick="window.NMLShell.openModalFromPopover('quickActionBtn', 'consultModal');" class="w-full text-left flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                <span class="text-gold-text">${iconSvg('calendar-days', 'w-4 h-4')}</span>
                                <span>Quick Consultation</span>
                            </button>
                            <a href="contact.html" role="menuitem" class="flex items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                <span class="text-gold-text">${iconSvg('briefcase', 'w-4 h-4')}</span>
                                <span>Schedule Chamber Slot</span>
                            </a>
                        </div>
                    </div>

                    <div class="relative" data-popover-container>
                        <button type="button" id="profileBtn" aria-expanded="false" aria-controls="profileMenu" aria-label="Chamber profile menu" class="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-navy-slate/80 hover:bg-navy-slate border border-white/15 text-white transition-colors">
                            <span class="w-6 h-6 rounded-full bg-gold text-navy flex items-center justify-center flex-shrink-0">
                                ${iconSvg('user', 'w-3.5 h-3.5')}
                            </span>
                            <span class="hidden lg:inline text-xs font-medium text-white">Chambers</span>
                            ${iconSvg('chevron-down', 'w-3.5 h-3.5 text-white/70 hidden sm:inline')}
                        </button>
                        <div id="profileMenu" role="menu" aria-label="Chamber profile menu" class="hidden fixed left-4 right-4 top-[4.25rem] w-auto sm:absolute sm:left-auto sm:right-0 sm:top-full sm:mt-2 sm:w-64 bg-white border border-soft rounded-card shadow-elevated overflow-hidden z-50 text-navy">
                            <div class="px-4 py-3 border-b border-soft bg-ivory">
                                <div class="text-xs font-bold text-navy">NML — Niti Mati Legal</div>
                                <div class="text-[11px] text-muted-strong mt-0.5">Chamber Portal • Delhi NCR</div>
                            </div>
                            <div class="py-1.5">
                                <button type="button" role="menuitem" onclick="window.NMLShell.openModalFromPopover('profileBtn', 'bciModal');" class="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                    <span class="text-gold-text">${iconSvg('shield-check', 'w-4 h-4')}</span>
                                    <span>BCI Rule 36 Notice</span>
                                </button>
                                <a href="contact.html" role="menuitem" class="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-navy hover:bg-ivory transition-colors">
                                    <span class="text-gold-text">${iconSvg('calendar-days', 'w-4 h-4')}</span>
                                    <span>Chambers &amp; Desk</span>
                                </a>
                                <div class="my-1 border-t border-soft"></div>
                                <button type="button" id="resetSessionDraftBtn" role="menuitem" class="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-semantic-error-text hover:bg-semantic-error-bg transition-colors">
                                    <span>${iconSvg('trash-2', 'w-4 h-4')}</span>
                                    <span>Reset Session Draft</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        `;

        document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
            window.NMLShell.toggleMobileDrawer();
        });

        const searchInput = document.getElementById('globalSearchInput');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                renderSearchResults(e.target.value);
            });
            searchInput.addEventListener('focus', (e) => {
                if (e.target.value.trim()) renderSearchResults(e.target.value);
            });
        }

        const bindPopover = (btnId, menuId, onOpen) => {
            const btn = document.getElementById(btnId);
            const menu = document.getElementById(menuId);
            if (!btn || !menu) return;
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const willOpen = menu.classList.contains('hidden');
                window.NMLShell.closeAllPopovers();
                if (willOpen) {
                    if (typeof onOpen === 'function') onOpen();
                    menu.classList.remove('hidden');
                    btn.setAttribute('aria-expanded', 'true');
                }
            });
        };

        bindPopover('notifBtn', 'notifPopover', renderNotificationItems);
        bindPopover('quickActionBtn', 'quickActionMenu');
        bindPopover('profileBtn', 'profileMenu');

        document.getElementById('resetSessionDraftBtn')?.addEventListener('click', promptResetSessionDraft);
        renderNotificationItems();
    }

    // 8. FOOTER MOUNTING
    function mountFooter() {
        const mount = document.getElementById('appFooterMount');
        if (!mount) return;

        mount.innerHTML = `
            <footer class="bg-white border-t border-soft text-navy pt-12 pb-10 px-4 sm:px-6 lg:px-8 mt-auto">
                <div class="max-w-7xl mx-auto">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b border-soft">
                        <div class="lg:col-span-4 space-y-3">
                            <div class="flex items-center gap-3">
                                ${brandEmblemSvg('w-10 h-10 flex-shrink-0')}
                                <div>
                                    <div class="font-serif text-xl font-bold tracking-[0.16em] text-navy leading-none">NML</div>
                                    <div class="text-[11px] font-semibold tracking-[0.22em] text-gold-text uppercase mt-1">Niti Mati Legal</div>
                                </div>
                            </div>
                            <p class="text-xs sm:text-sm text-muted leading-relaxed max-w-sm">
                                Principled counsel and strategic advocacy for enterprises and private clients across Trial Courts, High Courts, Arbitral Tribunals, and Statutory Forums.
                            </p>
                        </div>

                        <div class="lg:col-span-2 space-y-2.5">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-navy">Chamber Routes</h4>
                            <ul class="space-y-1.5 text-xs sm:text-sm text-muted">
                                <li><a href="index.html" class="hover:text-navy transition-colors">Home Overview</a></li>
                                <li><a href="triage.html" class="hover:text-navy transition-colors">Matter Triage</a></li>
                                <li><a href="readiness.html" class="hover:text-navy transition-colors">Readiness Score</a></li>
                                <li><a href="philosophy.html" class="hover:text-navy transition-colors">Philosophy</a></li>
                                <li><a href="engagement.html" class="hover:text-navy transition-colors">Engagement</a></li>
                                <li><a href="contact.html" class="hover:text-navy transition-colors">Chambers</a></li>
                            </ul>
                        </div>

                        <div class="lg:col-span-2 space-y-2.5">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-navy">Core Domains</h4>
                            <ul class="space-y-1.5 text-xs sm:text-sm text-muted">
                                <li><a href="practice-areas.html?domain=corporate" class="hover:text-navy transition-colors">Corporate Advisory</a></li>
                                <li><a href="practice-areas.html?domain=litigation" class="hover:text-navy transition-colors">Commercial Litigation</a></li>
                                <li><a href="practice-areas.html?domain=arbitration" class="hover:text-navy transition-colors">Domestic Arbitration</a></li>
                                <li><a href="practice-areas.html?domain=realestate" class="hover:text-navy transition-colors">Real Estate &amp; RERA</a></li>
                                <li><a href="practice-areas.html?domain=succession" class="hover:text-navy transition-colors">Testamentary Law</a></li>
                            </ul>
                        </div>

                        <div class="lg:col-span-4 space-y-2.5">
                            <h4 class="text-xs font-bold uppercase tracking-wider text-navy">Bar Council of India Rule 36</h4>
                            <p class="text-xs text-muted leading-relaxed">
                                This portal provides general chamber information for voluntary reference only and does not constitute advertisement, solicitation, or formal legal advice.
                            </p>
                            <button type="button" onclick="openModal('bciModal')" class="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-text hover:text-navy underline underline-offset-4 transition-colors">
                                <span>View Full Disclaimer Terms</span>
                                ${iconSvg('arrow-right', 'w-3.5 h-3.5')}
                            </button>
                        </div>
                    </div>

                    <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
                        <div>&copy; 2026 NML — Niti Mati Legal. All Rights Reserved.</div>
                        <div class="flex items-center gap-5">
                            <button type="button" onclick="openModal('bciModal')" class="hover:text-navy transition-colors">BCI Compliance</button>
                            <span>Privacy &amp; Confidentiality</span>
                        </div>
                    </div>
                </div>
            </footer>
        `;
    }

    // 9. SHELL PUBLIC CONTROLLER, ESCAPE & RESIZE MANAGEMENT
    let lastDrawerTrigger = null;

    function syncSidebarAriaHidden() {
        const sidebar = document.getElementById('appSidebar');
        if (!sidebar) return;
        if (window.innerWidth >= 1024) {
            sidebar.removeAttribute('aria-hidden');
        } else {
            const isOpen = sidebar.classList.contains('is-mobile-open');
            if (isOpen) {
                sidebar.removeAttribute('aria-hidden');
            } else {
                sidebar.setAttribute('aria-hidden', 'true');
            }
        }
    }

    function closeAllPopovers() {
        [
            { btn: 'notifBtn', menu: 'notifPopover' },
            { btn: 'quickActionBtn', menu: 'quickActionMenu' },
            { btn: 'profileBtn', menu: 'profileMenu' }
        ].forEach(({ btn, menu }) => {
            document.getElementById(menu)?.classList.add('hidden');
            document.getElementById(btn)?.setAttribute('aria-expanded', 'false');
        });
        const searchResults = document.getElementById('globalSearchResults');
        if (searchResults) searchResults.classList.add('hidden');
    }

    function openModalFromPopover(triggerBtnId, modalId) {
        closeAllPopovers();
        const triggerBtn = document.getElementById(triggerBtnId);
        if (triggerBtn && typeof triggerBtn.focus === 'function') {
            triggerBtn.focus();
        }
        if (typeof window.openModal === 'function') {
            window.openModal(modalId);
        } else {
            document.getElementById(modalId)?.showModal?.();
        }
    }

    function toggleMobileDrawer(forceOpen) {
        const sidebar = document.getElementById('appSidebar');
        const backdrop = document.getElementById('sidebarBackdrop');
        const menuBtn = document.getElementById('mobileMenuBtn');
        if (!sidebar) return;

        const currentlyOpen = sidebar.classList.contains('is-mobile-open');
        const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !currentlyOpen;

        if (shouldOpen && !currentlyOpen) {
            lastDrawerTrigger = document.activeElement;
        }

        sidebar.classList.toggle('is-mobile-open', shouldOpen);
        backdrop?.classList.toggle('is-open', shouldOpen);
        document.body.classList.toggle('mobile-drawer-open', shouldOpen);
        menuBtn?.setAttribute('aria-expanded', String(shouldOpen));
        syncSidebarAriaHidden();

        if (shouldOpen) {
            document.getElementById('sidebarMobileCloseBtn')?.focus();
        } else if (currentlyOpen && lastDrawerTrigger && typeof lastDrawerTrigger.focus === 'function') {
            lastDrawerTrigger.focus();
            lastDrawerTrigger = null;
        }
    }

    function toggleSidebarCollapse() {
        const nextCollapsed = !document.body.classList.contains('sidebar-collapsed');
        try {
            localStorage.setItem(SIDEBAR_STORAGE_KEY, nextCollapsed ? '1' : '0');
        } catch (_) {}
        applySidebarCollapsedState(nextCollapsed);
    }

    window.NMLShell = {
        toggleMobileDrawer,
        toggleSidebarCollapse,
        closeAllPopovers,
        openModalFromPopover,
        refreshNotifications: renderNotificationItems
    };

    window.addEventListener('nml:activity-updated', renderNotificationItems);

    // Mount immediately (script runs at end of <body>)
    mountSidebar();
    mountTopbar();
    mountFooter();
    mountGlobalModals();

    // Outside click closes open topbar popovers and search dropdown
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (!target.closest?.('[data-popover-container]') && !target.closest?.('#globalSearchWrapper')) {
            closeAllPopovers();
        }
    });

    // Single consolidated Escape handler for drawer and popovers
    window.addEventListener('keydown', (e) => {
        if (e.key !== 'Escape') return;
        if (document.querySelector('dialog[open]')) return;

        const sidebar = document.getElementById('appSidebar');
        if (sidebar && sidebar.classList.contains('is-mobile-open')) {
            toggleMobileDrawer(false);
            return;
        }

        const openPopoverBtn = ['notifBtn', 'quickActionBtn', 'profileBtn']
            .map(id => document.getElementById(id))
            .find(btn => btn && btn.getAttribute('aria-expanded') === 'true');
        const searchResults = document.getElementById('globalSearchResults');
        const searchOpen = searchResults && !searchResults.classList.contains('hidden');

        if (openPopoverBtn || searchOpen) {
            closeAllPopovers();
            if (openPopoverBtn) {
                openPopoverBtn.focus();
            } else {
                document.getElementById('globalSearchInput')?.focus();
            }
        }
    });

    // Reset mobile drawer cleanly when resizing to desktop (>= 1024px)
    window.addEventListener('resize', () => {
        if (window.innerWidth >= 1024) {
            const sidebar = document.getElementById('appSidebar');
            if (sidebar && sidebar.classList.contains('is-mobile-open')) {
                toggleMobileDrawer(false);
            }
            applySidebarCollapsedState(getSavedSidebarCollapsed());
            syncSidebarAriaHidden();
        } else {
            document.body.classList.remove('sidebar-collapsed');
            syncSidebarAriaHidden();
        }
    }, { passive: true });
})();
