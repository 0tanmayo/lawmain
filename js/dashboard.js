// =====================================================================
// NML — Niti Mati Legal | Executive Chamber Dashboard Controller (M2)
// =====================================================================

(function () {
    'use strict';

    const FALLBACK_ICONS = {
        'briefcase': '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>',
        'scale': '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
        'clock': '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
        'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
        'calendar-days': '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
        'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
        'folder-plus': '<path d="M12 10v6"/><path d="M9 13h6"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/>',
        'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
        'receipt': '<path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 17.5v-11"/>',
        'eye': '<path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"/><circle cx="12" cy="12" r="3"/>',
        'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
        'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
        'chevron-left': '<path d="m15 18-6-6 6-6"/>',
        'chevron-right': '<path d="m9 18 6-6-6-6"/>',
        'refresh-cw': '<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>',
        'compass': '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
        'file-text': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>',
        'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'
    };

    function iconSvg(name, className) {
        if (window.NMLIcons && typeof window.NMLIcons.svg === 'function') {
            return window.NMLIcons.svg(name, className || 'w-4 h-4');
        }
        const cls = className || 'w-4 h-4';
        const inner = FALLBACK_ICONS[name] || FALLBACK_ICONS['file-text'];
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${inner}</svg>`;
    }

    function escapeHtml(str) {
        return String(str == null ? '' : str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    // -----------------------------------------------------------------
    // 1. SAMPLE CHAMBER DATA (CLEARLY LABELED AS SAMPLE / DEMO)
    // -----------------------------------------------------------------
    const BASE_STATS = {
        totalCases: 48,
        activeCases: 26,
        pendingCases: 9,
        closedCases: 13,
        upcomingHearings: 7,
        totalClients: 34
    };

    const statsAdjustments = {
        totalCases: 0,
        activeCases: 0,
        pendingCases: 0,
        closedCases: 0,
        upcomingHearings: 0,
        totalClients: 0
    };

    const INITIAL_HEARINGS = [
        {
            id: 'hrg-1',
            caseNumber: 'CS (COMM) 412/2026',
            caseTitle: 'Vardhman Infra Ltd. v. Apex Logistics',
            clientName: 'Vardhman Infra Ltd.',
            courtName: 'Delhi High Court',
            hearingDate: '2026-12-18T10:30',
            advocate: 'Adv. R. Deshmukh',
            status: 'Urgent',
            practice: 'litigation',
            stage: 'Interim Injunction Arguments',
            summary: 'Order XXXIX Rules 1 & 2 CPC interim stay application arguments opposing wrongful invocation of performance bank guarantee.',
            isDemoAdded: false
        },
        {
            id: 'hrg-2',
            caseNumber: 'ARB.P. 184/2026',
            caseTitle: 'Kaveri Energy v. Metro Grid Corp.',
            clientName: 'Kaveri Energy Pvt. Ltd.',
            courtName: 'DIAC Arbitral Tribunal',
            hearingDate: '2026-12-19T14:30',
            advocate: 'Adv. M. Krishnan',
            status: 'Scheduled',
            practice: 'arbitration',
            stage: 'Section 17 & Issues Framing',
            summary: 'Section 17 interim relief hearing and settlement of draft issues before Hon’ble Sole Arbitrator at DIAC.',
            isDemoAdded: false
        },
        {
            id: 'hrg-3',
            caseNumber: 'CP (IB) 209/ND/2026',
            caseTitle: 'Surya Precision Works — Sec 9 IBC',
            clientName: 'Surya Precision Works',
            courtName: 'NCLT New Delhi',
            hearingDate: '2026-12-21T11:00',
            advocate: 'Adv. A. Sengupta',
            status: 'Pending Order',
            practice: 'corporate',
            stage: 'Clarifications on Demand Notice',
            summary: 'Clarifications on operational creditor demand notice under Section 8 IBC and pre-existing dispute correspondence.',
            isDemoAdded: false
        },
        {
            id: 'hrg-4',
            caseNumber: 'RERA/NCR/0841/2026',
            caseTitle: 'Mehta & Ors. v. Horizon Heights',
            clientName: 'Anil Mehta & 4 Ors.',
            courtName: 'UP RERA',
            hearingDate: '2026-12-22T15:00',
            advocate: 'Adv. S. Kapoor',
            status: 'Scheduled',
            practice: 'realestate',
            stage: 'Final Arguments',
            summary: 'Final hearing for refund with statutory MCLR+1% interest for 32-month residential possession delay.',
            isDemoAdded: false
        },
        {
            id: 'hrg-5',
            caseNumber: 'CS DJ 778/2025',
            caseTitle: 'Bhatia Estates v. Malhotra Holdings',
            clientName: 'Bhatia Estates LLP',
            courtName: 'Commercial Court, Saket',
            hearingDate: '2026-12-23T10:30',
            advocate: 'Adv. R. Deshmukh',
            status: 'Adjourned',
            practice: 'litigation',
            stage: 'Plaintiff Evidence (PW-1)',
            summary: 'Cross-examination of PW-1 and admissibility scrutiny of Section 65B / BSA electronic records certificate.',
            isDemoAdded: false
        },
        {
            id: 'hrg-6',
            caseNumber: 'O.M.P. (I) (COMM) 95/2026',
            caseTitle: 'Indus MedTech v. Northern Diagnostics',
            clientName: 'Indus MedTech Ltd.',
            courtName: 'Delhi High Court',
            hearingDate: '2026-12-26T10:30',
            advocate: 'Adv. M. Krishnan',
            status: 'Urgent',
            practice: 'arbitration',
            stage: 'Section 9 Urgent Notice',
            summary: 'Section 9 petition seeking post-termination asset preservation and restraint against performance security encashment.',
            isDemoAdded: false
        },
        {
            id: 'hrg-7',
            caseNumber: 'PROB. 34/2026',
            caseTitle: 'Estate of Late Shri H.N. Khanna',
            clientName: 'Nandini Khanna',
            courtName: 'District Court, Patiala House',
            hearingDate: '2026-12-28T11:30',
            advocate: 'Adv. S. Kapoor',
            status: 'Pending Order',
            practice: 'testamentary',
            stage: 'Attesting Witness Verification',
            summary: 'Verification of attesting witness affidavit under Section 63 of the Indian Succession Act, 1925.',
            isDemoAdded: false
        },
        {
            id: 'hrg-8',
            caseNumber: 'CS (COMM) 310/2025',
            caseTitle: 'Zenith Textiles v. Bharat Retail',
            clientName: 'Zenith Textiles',
            courtName: 'Commercial Court, Saket',
            hearingDate: '2026-12-14T10:30',
            advocate: 'Adv. A. Sengupta',
            status: 'Completed',
            practice: 'litigation',
            stage: 'Decree Recorded',
            summary: 'Consent decree recorded pursuant to Section 12A pre-institution mediation settlement schedule.',
            isDemoAdded: false
        }
    ];

    const SAMPLE_ACTIVITIES = [
        {
            id: 'sample-1',
            title: 'Section 12A Mediation Note Filed',
            detail: 'CS (COMM) 412/2026 • Vardhman Infra Ltd. — Delhi High Court',
            timeLabel: 'Today, 09:45 AM',
            source: 'sample'
        },
        {
            id: 'sample-2',
            title: '30-Year Sub-Registrar Search Report Updated',
            detail: 'RERA/NCR/0841/2026 • Encumbrance & title chain verified',
            timeLabel: 'Yesterday, 05:20 PM',
            source: 'sample'
        },
        {
            id: 'sample-3',
            title: 'Section 65B / BSA Certificate Vetted',
            detail: 'CS DJ 778/2025 • Email trail & server hash affidavit attached',
            timeLabel: '12 Dec 2026',
            source: 'sample'
        },
        {
            id: 'sample-4',
            title: 'Conflict Screening Cleared',
            detail: 'ARB.P. 184/2026 • Kaveri Energy Pvt. Ltd. — DIAC Tribunal',
            timeLabel: '11 Dec 2026',
            source: 'sample'
        }
    ];

    let hearingsData = INITIAL_HEARINGS.map(item => ({ ...item }));

    const tableState = {
        search: '',
        status: 'all',
        court: 'all',
        sortKey: 'hearingDate',
        sortDir: 'asc',
        page: 1,
        pageSize: 5,
        loading: false
    };

    // -----------------------------------------------------------------
    // 2. SESSION ACTIVITY HELPERS
    // -----------------------------------------------------------------
    function appendActivity(title, detail, source, type) {
        if (source === 'live' && window.NMLActivity && typeof window.NMLActivity.record === 'function') {
            window.NMLActivity.record(title, detail, type || 'session');
            return;
        }
        try {
            const raw = sessionStorage.getItem('nml_recent_activity');
            const list = raw ? JSON.parse(raw) : [];
            const items = Array.isArray(list) ? list : [];
            items.unshift({
                id: `${source || 'demo'}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                type: type || 'demo',
                title,
                detail,
                timestamp: new Date().toISOString(),
                timeLabel: 'Just now',
                source: source || 'demo'
            });
            sessionStorage.setItem('nml_recent_activity', JSON.stringify(items.slice(0, 25)));
            window.dispatchEvent(new CustomEvent('nml:activity-updated'));
        } catch (_) {}
    }

    function getSessionActivities() {
        const items = [];
        try {
            const rawPrefill = sessionStorage.getItem('nml_prefill');
            if (rawPrefill) {
                const parsed = JSON.parse(rawPrefill);
                if (parsed && (parsed.brief || parsed.practice)) {
                    items.push({
                        id: 'live-prefill',
                        title: 'Saved Diagnostic Brief Pending',
                        detail: parsed.brief ? parsed.brief.split('\n')[0] : `Practice: ${parsed.practice}`,
                        timeLabel: 'Active Draft',
                        source: 'live'
                    });
                }
            }
        } catch (_) {}

        try {
            const rawAct = sessionStorage.getItem('nml_recent_activity');
            if (rawAct) {
                const parsed = JSON.parse(rawAct);
                if (Array.isArray(parsed)) {
                    parsed.forEach(entry => {
                        items.push({
                            id: entry.id || `act-${Math.random()}`,
                            title: entry.title || 'Session Action',
                            detail: entry.detail || '',
                            timeLabel: entry.timeLabel || 'This session',
                            source: entry.source || 'live'
                        });
                    });
                }
            }
        } catch (_) {}

        return items;
    }

    // -----------------------------------------------------------------
    // 3. KPI STATISTICS GRID (#dashboardStatsGrid)
    // -----------------------------------------------------------------
    function renderStatsGrid() {
        const grid = document.getElementById('dashboardStatsGrid');
        if (!grid) return;

        const cards = [
            {
                key: 'totalCases',
                label: 'Total Cases',
                value: BASE_STATS.totalCases + statsAdjustments.totalCases,
                trend: statsAdjustments.totalCases > 0 ? `+${statsAdjustments.totalCases} demo added` : '+4 this month',
                icon: 'briefcase'
            },
            {
                key: 'activeCases',
                label: 'Active Cases',
                value: BASE_STATS.activeCases + statsAdjustments.activeCases,
                trend: 'In active litigation',
                icon: 'scale'
            },
            {
                key: 'pendingCases',
                label: 'Pending Cases',
                value: BASE_STATS.pendingCases + statsAdjustments.pendingCases,
                trend: 'Awaiting orders',
                icon: 'clock'
            },
            {
                key: 'closedCases',
                label: 'Closed Cases',
                value: BASE_STATS.closedCases + statsAdjustments.closedCases,
                trend: 'Decreed / settled',
                icon: 'check-circle-2'
            },
            {
                key: 'upcomingHearings',
                label: 'Upcoming Hearings',
                value: BASE_STATS.upcomingHearings + statsAdjustments.upcomingHearings,
                trend: statsAdjustments.upcomingHearings > 0 ? `+${statsAdjustments.upcomingHearings} scheduled (Demo)` : 'Next 14 days',
                icon: 'calendar-days'
            },
            {
                key: 'totalClients',
                label: 'Total Clients',
                value: BASE_STATS.totalClients + statsAdjustments.totalClients,
                trend: statsAdjustments.totalClients > 0 ? `+${statsAdjustments.totalClients} demo onboarded` : 'Retainer & advisory',
                icon: 'users'
            }
        ];

        grid.innerHTML = cards.map(card => `
            <article class="nml-card p-5 flex flex-col justify-between gap-3 hover:border-gold/70 transition-colors">
                <div class="flex items-center justify-between gap-2">
                    <span class="w-9 h-9 rounded-lg bg-ivory border border-soft text-navy flex items-center justify-center flex-shrink-0">
                        ${iconSvg(card.icon, 'w-[18px] h-[18px]')}
                    </span>
                    <span class="text-[11px] font-medium text-muted-strong bg-ivory border border-soft px-2 py-0.5 rounded-full">
                        Sample Data
                    </span>
                </div>
                <div>
                    <div class="text-2xl sm:text-3xl font-bold text-navy tabular-nums tracking-tight" data-stat-value="${card.key}">
                        ${card.value}
                    </div>
                    <div class="text-xs font-semibold text-muted uppercase tracking-wider mt-1">
                        ${escapeHtml(card.label)}
                    </div>
                </div>
                <div class="pt-2 border-t border-soft flex items-center gap-1.5 text-xs font-medium text-gold-text">
                    <span class="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0"></span>
                    <span class="truncate">${escapeHtml(card.trend)}</span>
                </div>
            </article>
        `).join('');
    }

    // -----------------------------------------------------------------
    // 4. UPCOMING COURT HEARINGS TABLE, FILTERS, SORTING, PAGINATION
    // -----------------------------------------------------------------
    function formatHearingDate(isoStr) {
        if (!isoStr) return 'TBD';
        const d = new Date(isoStr);
        if (Number.isNaN(d.getTime())) return isoStr;
        const datePart = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
        const timePart = d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
        return `${datePart}, ${timePart}`;
    }

    function getStatusBadgeHtml(status) {
        const map = {
            'Urgent': 'nml-badge-error',
            'Scheduled': 'nml-badge-warning',
            'Pending Order': 'nml-badge-warning',
            'Completed': 'nml-badge-success',
            'Adjourned': 'nml-badge-neutral'
        };
        const cls = map[status] || 'nml-badge-neutral';
        return `<span class="nml-badge ${cls}">${escapeHtml(status)}</span>`;
    }

    function populateCourtFilterOptions() {
        const select = document.getElementById('hearingsCourtFilter');
        if (!select) return;
        const currentVal = select.value || 'all';
        const courts = Array.from(new Set(hearingsData.map(h => h.courtName))).sort();
        select.innerHTML = `<option value="all">All Courts &amp; Tribunals</option>` +
            courts.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
        if (currentVal === 'all' || courts.includes(currentVal)) {
            select.value = currentVal;
        }
    }

    function getFilteredSortedHearings() {
        const q = tableState.search.trim().toLowerCase();
        const filtered = hearingsData.filter(item => {
            const matchesStatus = tableState.status === 'all' || item.status === tableState.status;
            const matchesCourt = tableState.court === 'all' || item.courtName === tableState.court;
            if (!matchesStatus || !matchesCourt) return false;
            if (!q) return true;
            return (
                item.caseNumber.toLowerCase().includes(q) ||
                item.caseTitle.toLowerCase().includes(q) ||
                item.clientName.toLowerCase().includes(q) ||
                item.courtName.toLowerCase().includes(q) ||
                item.advocate.toLowerCase().includes(q) ||
                item.status.toLowerCase().includes(q)
            );
        });

        const key = tableState.sortKey;
        const dir = tableState.sortDir === 'desc' ? -1 : 1;
        filtered.sort((a, b) => {
            const av = String(a[key] || '').toLowerCase();
            const bv = String(b[key] || '').toLowerCase();
            if (av < bv) return -1 * dir;
            if (av > bv) return 1 * dir;
            return 0;
        });

        return filtered;
    }

    function updateSortHeaderIndicators() {
        document.querySelectorAll('.hearings-sort-btn').forEach(btn => {
            const key = btn.getAttribute('data-sort');
            const th = btn.closest('th');
            const isActive = key === tableState.sortKey;
            if (th) {
                th.setAttribute('aria-sort', isActive ? (tableState.sortDir === 'asc' ? 'ascending' : 'descending') : 'none');
            }
            const indicator = btn.querySelector('.sort-indicator');
            if (indicator) {
                indicator.textContent = isActive ? (tableState.sortDir === 'asc' ? '▲' : '▼') : '↕';
                indicator.classList.toggle('text-gold-text', isActive);
                indicator.classList.toggle('text-muted', !isActive);
            }
        });
    }

    function renderSkeletonRows() {
        const tbody = document.getElementById('hearingsTableBody');
        const mobileCards = document.getElementById('hearingsMobileCards');
        const emptyState = document.getElementById('hearingsEmptyState');
        const tableWrapper = document.getElementById('hearingsTableWrapper');
        const pagination = document.getElementById('hearingsPagination');

        if (emptyState) emptyState.classList.add('hidden');
        if (tableWrapper) tableWrapper.classList.remove('hidden');
        if (pagination) pagination.innerHTML = `<span class="text-xs text-muted">Refreshing court docket...</span>`;

        if (tbody) {
            tbody.innerHTML = Array.from({ length: 5 }).map(() => `
                <tr class="border-b border-soft">
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-28"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-44"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-32"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-32"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-28"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-4 w-28"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-6 w-20 rounded-full"></div></td>
                    <td class="px-4 py-3.5"><div class="nml-skeleton h-7 w-24 ml-auto"></div></td>
                </tr>
            `).join('');
        }

        if (mobileCards) {
            mobileCards.classList.remove('hidden');
            mobileCards.innerHTML = Array.from({ length: 3 }).map(() => `
                <div class="p-4 rounded-card border border-soft bg-white space-y-3">
                    <div class="flex justify-between gap-2">
                        <div class="nml-skeleton h-4 w-32"></div>
                        <div class="nml-skeleton h-5 w-20 rounded-full"></div>
                    </div>
                    <div class="nml-skeleton h-5 w-4/5"></div>
                    <div class="nml-skeleton h-4 w-3/5"></div>
                </div>
            `).join('');
        }
    }

    function renderHearings() {
        const tbody = document.getElementById('hearingsTableBody');
        const mobileCards = document.getElementById('hearingsMobileCards');
        if (!tbody && !mobileCards) return;

        if (tableState.loading) {
            renderSkeletonRows();
            return;
        }

        updateSortHeaderIndicators();

        const emptyState = document.getElementById('hearingsEmptyState');
        const tableWrapper = document.getElementById('hearingsTableWrapper');
        const pagination = document.getElementById('hearingsPagination');

        const allFiltered = getFilteredSortedHearings();
        const total = allFiltered.length;
        const totalPages = Math.max(1, Math.ceil(total / tableState.pageSize));
        if (tableState.page > totalPages) tableState.page = totalPages;

        if (total === 0) {
            if (tbody) tbody.innerHTML = '';
            if (mobileCards) {
                mobileCards.innerHTML = '';
                mobileCards.classList.add('hidden');
            }
            if (tableWrapper) tableWrapper.classList.add('hidden');
            if (emptyState) emptyState.classList.remove('hidden');
            if (pagination) pagination.innerHTML = '';
            return;
        }

        if (emptyState) emptyState.classList.add('hidden');
        if (tableWrapper) tableWrapper.classList.remove('hidden');
        if (mobileCards) mobileCards.classList.remove('hidden');

        const startIdx = (tableState.page - 1) * tableState.pageSize;
        const pageItems = allFiltered.slice(startIdx, startIdx + tableState.pageSize);

        if (tbody) {
            tbody.innerHTML = pageItems.map(item => `
                <tr class="border-b border-soft last:border-b-0 hover:bg-ivory/60 transition-colors">
                    <td class="px-4 py-3.5 align-top whitespace-nowrap">
                        <div class="font-semibold text-xs text-navy tabular-nums">${escapeHtml(item.caseNumber)}</div>
                        ${item.isDemoAdded ? '<span class="inline-block mt-1 nml-badge nml-badge-warning">Demo</span>' : ''}
                    </td>
                    <td class="px-4 py-3.5 align-top">
                        <div class="font-medium text-xs sm:text-sm text-navy">${escapeHtml(item.caseTitle)}</div>
                        <div class="text-xs text-muted mt-0.5">${escapeHtml(item.stage)}</div>
                    </td>
                    <td class="px-4 py-3.5 align-top text-xs sm:text-sm text-navy whitespace-nowrap">${escapeHtml(item.clientName)}</td>
                    <td class="px-4 py-3.5 align-top text-xs sm:text-sm text-muted-strong whitespace-nowrap">${escapeHtml(item.courtName)}</td>
                    <td class="px-4 py-3.5 align-top text-xs text-navy tabular-nums whitespace-nowrap">${escapeHtml(formatHearingDate(item.hearingDate))}</td>
                    <td class="px-4 py-3.5 align-top text-xs sm:text-sm text-navy whitespace-nowrap">${escapeHtml(item.advocate)}</td>
                    <td class="px-4 py-3.5 align-top whitespace-nowrap">${getStatusBadgeHtml(item.status)}</td>
                    <td class="px-4 py-3.5 align-top text-right whitespace-nowrap">
                        <div class="inline-flex items-center justify-end gap-1.5">
                            <button type="button" data-inspect-hearing="${escapeHtml(item.id)}" class="nml-btn-secondary px-2.5 py-1.5 text-xs" title="Inspect hearing brief">
                                ${iconSvg('eye', 'w-3.5 h-3.5')}
                                <span>Inspect</span>
                            </button>
                            <button type="button" data-consult-hearing="${escapeHtml(item.id)}" class="nml-btn-primary px-2.5 py-1.5 text-xs">
                                <span>Consult</span>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        if (mobileCards) {
            mobileCards.innerHTML = pageItems.map(item => `
                <article class="p-4 rounded-card border border-soft bg-white shadow-card space-y-3">
                    <div class="flex items-start justify-between gap-2">
                        <div>
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="text-xs font-bold text-gold-text tabular-nums">${escapeHtml(item.caseNumber)}</span>
                                ${item.isDemoAdded ? '<span class="nml-badge nml-badge-warning">Demo</span>' : ''}
                            </div>
                            <h3 class="font-serif text-base font-bold text-navy mt-0.5">${escapeHtml(item.caseTitle)}</h3>
                        </div>
                        ${getStatusBadgeHtml(item.status)}
                    </div>
                    <dl class="grid grid-cols-2 gap-x-3 gap-y-2 text-xs pt-2 border-t border-soft">
                        <div>
                            <dt class="text-muted">Client</dt>
                            <dd class="font-medium text-navy truncate">${escapeHtml(item.clientName)}</dd>
                        </div>
                        <div>
                            <dt class="text-muted">Court</dt>
                            <dd class="font-medium text-navy truncate">${escapeHtml(item.courtName)}</dd>
                        </div>
                        <div>
                            <dt class="text-muted">Hearing Date</dt>
                            <dd class="font-medium text-navy tabular-nums">${escapeHtml(formatHearingDate(item.hearingDate))}</dd>
                        </div>
                        <div>
                            <dt class="text-muted">Advocate</dt>
                            <dd class="font-medium text-navy truncate">${escapeHtml(item.advocate)}</dd>
                        </div>
                    </dl>
                    <div class="pt-2 border-t border-soft flex items-center gap-2">
                        <button type="button" data-inspect-hearing="${escapeHtml(item.id)}" class="nml-btn-secondary flex-1 py-2 text-xs">
                            ${iconSvg('eye', 'w-3.5 h-3.5')}
                            <span>Inspect Brief</span>
                        </button>
                        <button type="button" data-consult-hearing="${escapeHtml(item.id)}" class="nml-btn-primary flex-1 py-2 text-xs">
                            <span>Book Consult</span>
                        </button>
                    </div>
                </article>
            `).join('');
        }

        if (pagination) {
            const endIdx = Math.min(total, startIdx + pageItems.length);
            const pageButtons = Array.from({ length: totalPages }, (_, idx) => idx + 1).map(p => `
                <button type="button" data-hearing-page="${p}" class="min-w-[36px] min-h-[36px] px-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                    p === tableState.page
                        ? 'bg-navy text-white border-navy'
                        : 'bg-white text-navy border-soft hover:border-navy'
                }" aria-label="Page ${p}" ${p === tableState.page ? 'aria-current="page"' : ''}>${p}</button>
            `).join('');

            pagination.innerHTML = `
                <div class="text-xs text-muted">
                    Showing <strong class="text-navy tabular-nums">${startIdx + 1}–${endIdx}</strong> of <strong class="text-navy tabular-nums">${total}</strong> hearings <span class="text-muted-strong">(Sample Data)</span>
                </div>
                <div class="flex items-center gap-1.5">
                    <button type="button" data-hearing-page="${tableState.page - 1}" ${tableState.page <= 1 ? 'disabled' : ''} class="min-h-[36px] px-3 rounded-lg text-xs font-semibold border border-soft bg-white text-navy hover:border-navy disabled:opacity-45 disabled:pointer-events-none inline-flex items-center gap-1">
                        ${iconSvg('chevron-left', 'w-3.5 h-3.5')}
                        <span>Prev</span>
                    </button>
                    ${pageButtons}
                    <button type="button" data-hearing-page="${tableState.page + 1}" ${tableState.page >= totalPages ? 'disabled' : ''} class="min-h-[36px] px-3 rounded-lg text-xs font-semibold border border-soft bg-white text-navy hover:border-navy disabled:opacity-45 disabled:pointer-events-none inline-flex items-center gap-1">
                        <span>Next</span>
                        ${iconSvg('chevron-right', 'w-3.5 h-3.5')}
                    </button>
                </div>
            `;
        }
    }

    function resetHearingsFilters() {
        tableState.search = '';
        tableState.status = 'all';
        tableState.court = 'all';
        tableState.page = 1;
        const searchEl = document.getElementById('hearingsSearchInput');
        const statusEl = document.getElementById('hearingsStatusFilter');
        const courtEl = document.getElementById('hearingsCourtFilter');
        if (searchEl) searchEl.value = '';
        if (statusEl) statusEl.value = 'all';
        if (courtEl) courtEl.value = 'all';
        renderHearings();
    }

    function openHearingDetailModal(hearingId) {
        const item = hearingsData.find(h => h.id === hearingId);
        if (!item) return;

        const titleEl = document.getElementById('hearingDetailTitle');
        const metaEl = document.getElementById('hearingDetailMeta');
        const bodyEl = document.getElementById('hearingDetailBody');
        const consultBtn = document.getElementById('hearingDetailConsultBtn');

        if (titleEl) titleEl.textContent = item.caseTitle;
        if (metaEl) metaEl.textContent = `${item.caseNumber} • ${item.courtName}`;

        if (bodyEl) {
            bodyEl.innerHTML = `
                <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-soft">
                    <div class="flex items-center gap-2 flex-wrap">
                        ${getStatusBadgeHtml(item.status)}
                        <span class="nml-badge ${item.isDemoAdded ? 'nml-badge-warning' : 'nml-badge-neutral'}">
                            ${item.isDemoAdded ? 'Demo Workflow Entry' : 'Sample Data (Demo)'}
                        </span>
                    </div>
                    <span class="text-xs font-medium text-muted tabular-nums">${escapeHtml(formatHearingDate(item.hearingDate))}</span>
                </div>
                <dl class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
                    <div class="p-3 rounded-lg bg-ivory border border-soft">
                        <dt class="text-xs text-muted">Client</dt>
                        <dd class="font-semibold text-navy mt-0.5">${escapeHtml(item.clientName)}</dd>
                    </div>
                    <div class="p-3 rounded-lg bg-ivory border border-soft">
                        <dt class="text-xs text-muted">Assigned Advocate</dt>
                        <dd class="font-semibold text-navy mt-0.5">${escapeHtml(item.advocate)}</dd>
                    </div>
                    <div class="p-3 rounded-lg bg-ivory border border-soft sm:col-span-2">
                        <dt class="text-xs text-muted">Procedural Stage</dt>
                        <dd class="font-semibold text-navy mt-0.5">${escapeHtml(item.stage)}</dd>
                    </div>
                </dl>
                <div class="space-y-1.5">
                    <div class="text-xs font-semibold uppercase tracking-wider text-muted-strong">Docket Summary</div>
                    <p class="text-xs sm:text-sm text-navy leading-relaxed">${escapeHtml(item.summary)}</p>
                </div>
            `;
        }

        if (consultBtn) {
            const params = new URLSearchParams({
                practice: item.practice || 'litigation',
                brief: `Docket Inquiry: ${item.caseNumber} (${item.caseTitle}) — ${item.courtName}\nStage: ${item.stage}`
            });
            consultBtn.href = `contact.html?${params.toString()}`;
        }

        window.openModal?.('hearingDetailModal');
    }

    function navigateHearingToConsult(hearingId) {
        const item = hearingsData.find(h => h.id === hearingId);
        if (!item) return;
        const practice = item.practice || 'litigation';
        const brief = `Docket Brief: ${item.caseNumber} — ${item.caseTitle}\nForum: ${item.courtName}\nScheduled: ${formatHearingDate(item.hearingDate)}`;
        try {
            sessionStorage.setItem('nml_prefill', JSON.stringify({ practice, brief }));
        } catch (_) {}
        const params = new URLSearchParams({ practice, brief });
        window.location.href = `contact.html?${params.toString()}`;
    }

    function bindHearingControls() {
        document.getElementById('hearingsSearchInput')?.addEventListener('input', (e) => {
            tableState.search = e.target.value || '';
            tableState.page = 1;
            renderHearings();
        });

        document.getElementById('hearingsStatusFilter')?.addEventListener('change', (e) => {
            tableState.status = e.target.value || 'all';
            tableState.page = 1;
            renderHearings();
        });

        document.getElementById('hearingsCourtFilter')?.addEventListener('change', (e) => {
            tableState.court = e.target.value || 'all';
            tableState.page = 1;
            renderHearings();
        });

        document.querySelectorAll('.hearings-sort-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-sort');
                if (!key) return;
                if (tableState.sortKey === key) {
                    tableState.sortDir = tableState.sortDir === 'asc' ? 'desc' : 'asc';
                } else {
                    tableState.sortKey = key;
                    tableState.sortDir = 'asc';
                }
                tableState.page = 1;
                renderHearings();
            });
        });

        const skeletonBtn = document.getElementById('hearingsSkeletonToggle');
        if (skeletonBtn) {
            skeletonBtn.addEventListener('click', () => {
                if (tableState.loading) return;
                tableState.loading = true;
                skeletonBtn.disabled = true;
                renderHearings();
                setTimeout(() => {
                    tableState.loading = false;
                    skeletonBtn.disabled = false;
                    renderHearings();
                    window.showToast?.('Upcoming hearings docket refreshed (Sample Data).', 'info');
                }, 650);
            });
        }

        document.getElementById('hearingsEmptyResetBtn')?.addEventListener('click', resetHearingsFilters);
        document.getElementById('hearingsResetBtn')?.addEventListener('click', resetHearingsFilters);

        // Event delegation for table/mobile card buttons & pagination
        document.addEventListener('click', (e) => {
            const inspectBtn = e.target.closest?.('[data-inspect-hearing]');
            if (inspectBtn) {
                openHearingDetailModal(inspectBtn.getAttribute('data-inspect-hearing'));
                return;
            }
            const consultBtn = e.target.closest?.('[data-consult-hearing]');
            if (consultBtn) {
                navigateHearingToConsult(consultBtn.getAttribute('data-consult-hearing'));
                return;
            }
            const pageBtn = e.target.closest?.('[data-hearing-page]');
            if (pageBtn && !pageBtn.disabled) {
                const nextPage = Number(pageBtn.getAttribute('data-hearing-page'));
                if (nextPage > 0) {
                    tableState.page = nextPage;
                    renderHearings();
                }
            }
        });
    }

    // -----------------------------------------------------------------
    // 5. RECENT ACTIVITIES FEED (#recentActivitiesList)
    // -----------------------------------------------------------------
    function renderRecentActivities() {
        const listEl = document.getElementById('recentActivitiesList');
        if (!listEl) return;

        const sessionItems = getSessionActivities();
        const combined = [...sessionItems, ...SAMPLE_ACTIVITIES].slice(0, 8);

        listEl.innerHTML = combined.map(act => {
            let badgeHtml = '<span class="nml-badge nml-badge-neutral">Sample Activity</span>';
            let dotClass = 'bg-muted';
            if (act.source === 'live') {
                badgeHtml = '<span class="nml-badge nml-badge-success">Live Session</span>';
                dotClass = 'bg-semantic-success';
            } else if (act.source === 'demo') {
                badgeHtml = '<span class="nml-badge nml-badge-warning">Demo Workflow</span>';
                dotClass = 'bg-semantic-warning';
            }

            return `
                <li class="p-3.5 rounded-lg bg-ivory/70 border border-soft flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full ${dotClass} mt-1.5 flex-shrink-0"></span>
                    <div class="min-w-0 flex-1 space-y-1">
                        <div class="flex items-center justify-between gap-2 flex-wrap">
                            <span class="text-xs sm:text-sm font-semibold text-navy">${escapeHtml(act.title)}</span>
                            ${badgeHtml}
                        </div>
                        ${act.detail ? `<p class="text-xs text-muted-strong leading-relaxed">${escapeHtml(act.detail)}</p>` : ''}
                        <div class="text-[11px] text-muted-strong">${escapeHtml(act.timeLabel || '')}</div>
                    </div>
                </li>
            `;
        }).join('');
    }

    // -----------------------------------------------------------------
    // 6. FIVE R3 QUICK ACTIONS + #quickDemoModal
    // -----------------------------------------------------------------
    const DEMO_ACTIONS = {
        'add-client': {
            title: 'Add New Client',
            subtitle: 'Record a sample client profile in the current chamber session.',
            submitLabel: 'Save Demo Client',
            fieldsHtml: `
                <div>
                    <label for="demoClientName" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Client / Entity Name *</label>
                    <input id="demoClientName" name="clientName" type="text" required placeholder="e.g., Meridian Logistics Pvt. Ltd." class="nml-input px-3.5 py-2.5 text-sm">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoClientType" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Entity Category *</label>
                        <select id="demoClientType" name="clientType" required class="nml-input px-3.5 py-2.5 text-sm">
                            <option value="Corporate Entity">Corporate Entity</option>
                            <option value="Private Individual">Private Individual</option>
                            <option value="LLP / Partnership">LLP / Partnership</option>
                            <option value="Family Trust">Family Trust</option>
                        </select>
                    </div>
                    <div>
                        <label for="demoClientContact" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Primary Contact *</label>
                        <input id="demoClientContact" name="clientContact" type="text" required placeholder="counsel@meridian.in" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                </div>
            `
        },
        'create-case': {
            title: 'Create New Case',
            subtitle: 'Register a sample case file and update active chamber counters.',
            submitLabel: 'Create Demo Case',
            fieldsHtml: `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoCaseNumber" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Case / Filing Number *</label>
                        <input id="demoCaseNumber" name="caseNumber" type="text" required placeholder="CS (COMM) 509/2026" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoCaseForum" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Forum *</label>
                        <select id="demoCaseForum" name="courtName" required class="nml-input px-3.5 py-2.5 text-sm">
                            <option value="Delhi High Court">Delhi High Court</option>
                            <option value="Commercial Court, Saket">Commercial Court, Saket</option>
                            <option value="DIAC Arbitral Tribunal">DIAC Arbitral Tribunal</option>
                            <option value="NCLT New Delhi">NCLT New Delhi</option>
                            <option value="UP RERA">UP RERA</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label for="demoCaseTitle" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Case Cause Title *</label>
                    <input id="demoCaseTitle" name="caseTitle" type="text" required placeholder="e.g., Orion Systems v. Apex Infrastructure" class="nml-input px-3.5 py-2.5 text-sm">
                </div>
                <div>
                    <label for="demoCaseClient" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Client Name *</label>
                    <input id="demoCaseClient" name="clientName" type="text" required placeholder="Orion Systems Pvt. Ltd." class="nml-input px-3.5 py-2.5 text-sm">
                </div>
            `
        },
        'schedule-hearing': {
            title: 'Schedule Hearing',
            subtitle: 'Add a sample court date directly into the Upcoming Court Hearings table.',
            submitLabel: 'Schedule Demo Hearing',
            fieldsHtml: `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoHearingCaseNo" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Case Number *</label>
                        <input id="demoHearingCaseNo" name="caseNumber" type="text" required placeholder="CS (COMM) 518/2026" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoHearingStatus" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Status *</label>
                        <select id="demoHearingStatus" name="status" required class="nml-input px-3.5 py-2.5 text-sm">
                            <option value="Scheduled">Scheduled</option>
                            <option value="Urgent">Urgent</option>
                            <option value="Pending Order">Pending Order</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label for="demoHearingTitle" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Case Title *</label>
                    <input id="demoHearingTitle" name="caseTitle" type="text" required placeholder="e.g., Aravali Builders v. Summit Steel" class="nml-input px-3.5 py-2.5 text-sm">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoHearingClient" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Client Name *</label>
                        <input id="demoHearingClient" name="clientName" type="text" required placeholder="Aravali Builders Ltd." class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoHearingCourt" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Court / Tribunal *</label>
                        <select id="demoHearingCourt" name="courtName" required class="nml-input px-3.5 py-2.5 text-sm">
                            <option value="Delhi High Court">Delhi High Court</option>
                            <option value="Commercial Court, Saket">Commercial Court, Saket</option>
                            <option value="DIAC Arbitral Tribunal">DIAC Arbitral Tribunal</option>
                            <option value="NCLT New Delhi">NCLT New Delhi</option>
                            <option value="UP RERA">UP RERA</option>
                            <option value="District Court, Patiala House">District Court, Patiala House</option>
                        </select>
                    </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoHearingDate" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Hearing Date &amp; Time *</label>
                        <input id="demoHearingDate" name="hearingDate" type="datetime-local" required value="2026-12-29T10:30" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoHearingAdvocate" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Assigned Advocate *</label>
                        <input id="demoHearingAdvocate" name="advocate" type="text" required value="Adv. R. Deshmukh" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                </div>
            `
        },
        'upload-document': {
            title: 'Upload Document',
            subtitle: 'Simulate attaching a pleading, agreement, or Section 65B certificate.',
            submitLabel: 'Log Demo Upload',
            fieldsHtml: `
                <div>
                    <label for="demoDocTitle" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Document Title *</label>
                    <input id="demoDocTitle" name="docTitle" type="text" required placeholder="e.g., Section 65B Electronic Evidence Affidavit" class="nml-input px-3.5 py-2.5 text-sm">
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoDocCase" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Matter Reference *</label>
                        <input id="demoDocCase" name="matterRef" type="text" required placeholder="CS (COMM) 412/2026" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoDocCategory" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Document Category *</label>
                        <select id="demoDocCategory" name="docCategory" required class="nml-input px-3.5 py-2.5 text-sm">
                            <option value="Pleading / Petition">Pleading / Petition</option>
                            <option value="Sec 65B / BSA Certificate">Sec 65B / BSA Certificate</option>
                            <option value="Executed Contract">Executed Contract</option>
                            <option value="Title / Search Report">Title / Search Report</option>
                        </select>
                    </div>
                </div>
                <div>
                    <label for="demoDocFile" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Select File (Optional Demo Input)</label>
                    <input id="demoDocFile" name="docFile" type="file" class="nml-input px-3 py-2 text-xs file:mr-3 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:bg-ivory file:text-navy file:font-semibold">
                </div>
            `
        },
        'create-invoice': {
            title: 'Create Invoice',
            subtitle: 'Generate a sample professional fee note entry for session demonstration.',
            submitLabel: 'Record Demo Invoice',
            fieldsHtml: `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label for="demoInvoiceRef" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Fee Note Number *</label>
                        <input id="demoInvoiceRef" name="invoiceRef" type="text" required value="NML/FN/2026-114" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                    <div>
                        <label for="demoInvoiceAmount" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Amount (INR) *</label>
                        <input id="demoInvoiceAmount" name="amount" type="number" min="500" step="500" required placeholder="25000" class="nml-input px-3.5 py-2.5 text-sm">
                    </div>
                </div>
                <div>
                    <label for="demoInvoiceClient" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Client / Matter Name *</label>
                    <input id="demoInvoiceClient" name="clientName" type="text" required placeholder="Vardhman Infra Ltd. — CS (COMM) 412/2026" class="nml-input px-3.5 py-2.5 text-sm">
                </div>
                <div>
                    <label for="demoInvoiceStage" class="block text-xs font-semibold uppercase tracking-wider text-navy mb-1.5">Billing Milestone *</label>
                    <select id="demoInvoiceStage" name="billingStage" required class="nml-input px-3.5 py-2.5 text-sm">
                        <option value="Appearance & Argument Fee">Appearance &amp; Argument Fee</option>
                        <option value="Drafting & Filing Milestone">Drafting &amp; Filing Milestone</option>
                        <option value="Monthly Retainer">Monthly Retainer</option>
                        <option value="Preliminary Consultation">Preliminary Consultation</option>
                    </select>
                </div>
            `
        }
    };

    let activeDemoActionKey = null;

    function mountDashboardModals() {
        if (!document.getElementById('hearingDetailModal')) {
            const detailDlg = document.createElement('dialog');
            detailDlg.id = 'hearingDetailModal';
            detailDlg.setAttribute('aria-labelledby', 'hearingDetailTitle');
            detailDlg.className = 'legal-dialog w-full max-w-xl';
            detailDlg.innerHTML = `
                <div class="bg-white w-full rounded-modal overflow-hidden">
                    <div class="bg-navy text-white px-6 py-5 border-b border-navy-slate flex items-start justify-between gap-4">
                        <div class="min-w-0">
                            <div id="hearingDetailMeta" class="text-[11px] font-semibold uppercase tracking-widest text-gold truncate">Docket Brief</div>
                            <h3 id="hearingDetailTitle" class="font-serif text-xl sm:text-2xl font-bold text-white mt-0.5">Hearing Summary</h3>
                        </div>
                        <button type="button" onclick="closeModal('hearingDetailModal')" aria-label="Close hearing brief" class="text-white/75 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0">
                            ${iconSvg('x', 'w-5 h-5')}
                        </button>
                    </div>
                    <div id="hearingDetailBody" class="p-6 space-y-4 bg-white"></div>
                    <div class="px-6 py-4 bg-ivory border-t border-soft flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <a href="triage.html" class="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-text hover:text-navy underline underline-offset-4">
                            ${iconSvg('compass', 'w-3.5 h-3.5')}
                            <span>Open Matter Triage</span>
                        </a>
                        <div class="flex items-center gap-2.5 justify-end">
                            <button type="button" onclick="closeModal('hearingDetailModal')" class="nml-btn-secondary px-4 py-2 text-xs">Close</button>
                            <a id="hearingDetailConsultBtn" href="contact.html" class="nml-btn-primary px-4 py-2 text-xs">
                                <span>Book Consultation</span>
                                ${iconSvg('arrow-right', 'w-3.5 h-3.5')}
                            </a>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(detailDlg);
        }

        if (!document.getElementById('quickDemoModal')) {
            const demoDlg = document.createElement('dialog');
            demoDlg.id = 'quickDemoModal';
            demoDlg.setAttribute('aria-labelledby', 'quickDemoModalTitle');
            demoDlg.className = 'legal-dialog w-full max-w-lg';
            demoDlg.innerHTML = `
                <div class="bg-white w-full rounded-modal overflow-hidden">
                    <div class="bg-navy text-white px-6 py-5 border-b border-navy-slate flex items-start justify-between gap-4">
                        <div class="min-w-0">
                            <div class="flex items-center gap-2 flex-wrap">
                                <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-gold text-navy">
                                    Demo Workflow
                                </span>
                                <span class="text-[11px] text-white/75">Session Simulation Only</span>
                            </div>
                            <h3 id="quickDemoModalTitle" class="font-serif text-xl sm:text-2xl font-bold text-white mt-1.5">Chamber Action</h3>
                            <p id="quickDemoModalSubtitle" class="text-xs text-white/75 mt-0.5"></p>
                        </div>
                        <button type="button" onclick="closeModal('quickDemoModal')" aria-label="Close demo action modal" class="text-white/75 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors flex-shrink-0">
                            ${iconSvg('x', 'w-5 h-5')}
                        </button>
                    </div>
                    <form id="quickDemoForm" class="p-6 space-y-4 bg-white">
                        <div id="quickDemoFields" class="space-y-4"></div>
                        <div class="p-3 rounded-lg bg-ivory border border-soft text-xs text-muted-strong">
                            Note: This simulated chamber action updates the local dashboard view for the active browser session only.
                        </div>
                        <div class="pt-2 border-t border-soft flex items-center justify-end gap-2.5">
                            <button type="button" onclick="closeModal('quickDemoModal')" class="nml-btn-secondary px-4 py-2 text-xs">Cancel</button>
                            <button id="quickDemoSubmitBtn" type="submit" class="nml-btn-primary px-5 py-2 text-xs">Save Demo Entry</button>
                        </div>
                    </form>
                </div>
            `;
            document.body.appendChild(demoDlg);

            document.getElementById('quickDemoForm')?.addEventListener('submit', handleQuickDemoSubmit);
        }

        window.initDialogs?.();
    }

    function openQuickDemoModal(actionKey) {
        const cfg = DEMO_ACTIONS[actionKey];
        if (!cfg) return;
        activeDemoActionKey = actionKey;

        const titleEl = document.getElementById('quickDemoModalTitle');
        const subEl = document.getElementById('quickDemoModalSubtitle');
        const fieldsEl = document.getElementById('quickDemoFields');
        const submitBtn = document.getElementById('quickDemoSubmitBtn');

        if (titleEl) titleEl.textContent = cfg.title;
        if (subEl) subEl.textContent = cfg.subtitle;
        if (fieldsEl) fieldsEl.innerHTML = cfg.fieldsHtml;
        if (submitBtn) submitBtn.textContent = cfg.submitLabel;

        window.openModal?.('quickDemoModal');
    }

    function handleQuickDemoSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const data = new FormData(form);

        if (activeDemoActionKey === 'add-client') {
            const name = String(data.get('clientName') || '').trim();
            const type = String(data.get('clientType') || '').trim();
            const contact = String(data.get('clientContact') || '').trim();
            statsAdjustments.totalClients += 1;
            renderStatsGrid();
            appendActivity(`Client Added (Demo): ${name}`, `${type} • ${contact}`, 'demo', 'demo');
            window.showToast?.(`Demo client "${name}" added to session overview.`, 'success');
        } else if (activeDemoActionKey === 'create-case') {
            const caseNo = String(data.get('caseNumber') || '').trim();
            const courtName = String(data.get('courtName') || '').trim();
            const caseTitle = String(data.get('caseTitle') || '').trim();
            const clientName = String(data.get('clientName') || '').trim();
            statsAdjustments.totalCases += 1;
            statsAdjustments.activeCases += 1;
            renderStatsGrid();
            appendActivity(`Case Created (Demo): ${caseNo}`, `${caseTitle} • ${clientName} (${courtName})`, 'demo', 'demo');
            window.showToast?.(`Demo case ${caseNo} recorded in chamber overview.`, 'success');
        } else if (activeDemoActionKey === 'schedule-hearing') {
            const caseNumber = String(data.get('caseNumber') || '').trim();
            const status = String(data.get('status') || 'Scheduled').trim();
            const caseTitle = String(data.get('caseTitle') || '').trim();
            const clientName = String(data.get('clientName') || '').trim();
            const courtName = String(data.get('courtName') || '').trim();
            const hearingDate = String(data.get('hearingDate') || '2026-12-29T10:30').trim();
            const advocate = String(data.get('advocate') || 'Adv. R. Deshmukh').trim();
            const newId = `hrg-demo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

            hearingsData.unshift({
                id: newId,
                caseNumber,
                caseTitle,
                clientName,
                courtName,
                hearingDate,
                advocate,
                status,
                practice: 'litigation',
                stage: 'Demo Scheduled Hearing',
                summary: 'Scheduled via Executive Dashboard Quick Action (Demo Workflow for current session).',
                isDemoAdded: true
            });

            statsAdjustments.upcomingHearings += 1;
            tableState.search = '';
            tableState.status = 'all';
            tableState.court = 'all';
            const searchEl = document.getElementById('hearingsSearchInput');
            const statusEl = document.getElementById('hearingsStatusFilter');
            if (searchEl) searchEl.value = '';
            if (statusEl) statusEl.value = 'all';
            populateCourtFilterOptions();
            const courtEl = document.getElementById('hearingsCourtFilter');
            if (courtEl) courtEl.value = 'all';

            const sortedList = getFilteredSortedHearings();
            const newIdx = sortedList.findIndex(item => item.id === newId);
            tableState.page = newIdx >= 0 ? Math.floor(newIdx / tableState.pageSize) + 1 : 1;

            renderStatsGrid();
            renderHearings();
            appendActivity(`Hearing Scheduled (Demo): ${caseNumber}`, `${caseTitle} • ${courtName} (${formatHearingDate(hearingDate)})`, 'demo', 'demo');
            window.showToast?.(`Demo hearing scheduled for ${caseNumber}.`, 'success');
        } else if (activeDemoActionKey === 'upload-document') {
            const docTitle = String(data.get('docTitle') || '').trim();
            const matterRef = String(data.get('matterRef') || '').trim();
            const docCategory = String(data.get('docCategory') || '').trim();
            const fileInput = document.getElementById('demoDocFile');
            const fileName = fileInput?.files?.[0]?.name || 'sample-brief.pdf';
            appendActivity(`Document Logged (Demo): ${docTitle}`, `${matterRef} • ${docCategory} (${fileName})`, 'demo', 'demo');
            window.showToast?.(`Demo document "${docTitle}" logged.`, 'success');
        } else if (activeDemoActionKey === 'create-invoice') {
            const ref = String(data.get('invoiceRef') || '').trim();
            const amount = Number(data.get('amount') || 0).toLocaleString('en-IN');
            const clientName = String(data.get('clientName') || '').trim();
            const stage = String(data.get('billingStage') || '').trim();
            appendActivity(`Fee Note Created (Demo): ${ref}`, `INR ${amount} • ${clientName} (${stage})`, 'demo', 'demo');
            window.showToast?.(`Demo fee note ${ref} (INR ${amount}) generated.`, 'success');
        }

        renderRecentActivities();
        window.closeModal?.('quickDemoModal');
        form.reset();
    }

    function renderQuickActionsIfNeeded() {
        const container = document.getElementById('dashboardQuickActions');
        if (!container) return;

        if (!container.querySelector('[data-demo-action]')) {
            const actions = [
                { key: 'add-client', label: 'Add New Client', icon: 'users' },
                { key: 'create-case', label: 'Create New Case', icon: 'folder-plus' },
                { key: 'schedule-hearing', label: 'Schedule Hearing', icon: 'calendar-days' },
                { key: 'upload-document', label: 'Upload Document', icon: 'upload' },
                { key: 'create-invoice', label: 'Create Invoice', icon: 'receipt' }
            ];

            container.innerHTML = actions.map(act => `
                <button type="button" data-demo-action="${act.key}" class="nml-btn-secondary w-full justify-between px-3.5 py-2.5 text-xs sm:text-sm">
                    <span class="inline-flex items-center gap-2.5 min-w-0">
                        <span class="text-gold-text flex-shrink-0">${iconSvg(act.icon, 'w-4 h-4')}</span>
                        <span class="truncate">${escapeHtml(act.label)}</span>
                    </span>
                    <span class="text-[11px] font-medium text-muted-strong bg-ivory border border-soft px-2 py-0.5 rounded-full flex-shrink-0">Demo Workflow</span>
                </button>
            `).join('');
        }

        document.addEventListener('click', (e) => {
            const btn = e.target.closest?.('[data-demo-action]');
            if (!btn) return;
            openQuickDemoModal(btn.getAttribute('data-demo-action'));
        });
    }

    // -----------------------------------------------------------------
    // 7. INITIALIZATION
    // -----------------------------------------------------------------
    let dashboardInitialized = false;

    function initDashboard() {
        if (dashboardInitialized) return;
        const hasDashboardMount = Boolean(
            document.getElementById('dashboardStatsGrid') ||
            document.getElementById('hearingsTableBody') ||
            document.getElementById('recentActivitiesList') ||
            document.getElementById('dashboardQuickActions')
        );
        if (!hasDashboardMount) return;
        dashboardInitialized = true;

        mountDashboardModals();
        renderStatsGrid();
        populateCourtFilterOptions();
        bindHearingControls();
        renderHearings();
        renderRecentActivities();
        renderQuickActionsIfNeeded();

        window.addEventListener('nml:activity-updated', renderRecentActivities);
        window.addEventListener('nml:session-reset', () => {
            hearingsData = INITIAL_HEARINGS.map(item => ({ ...item }));
            Object.keys(statsAdjustments).forEach(k => { statsAdjustments[k] = 0; });
            populateCourtFilterOptions();
            renderStatsGrid();
            resetHearingsFilters();
            renderRecentActivities();
        });
    }

    window.NMLDashboard = {
        init: initDashboard,
        openQuickDemoModal,
        resetHearingsFilters,
        renderHearings,
        renderStatsGrid,
        renderRecentActivities
    };

    window.addEventListener('DOMContentLoaded', initDashboard);
})();
