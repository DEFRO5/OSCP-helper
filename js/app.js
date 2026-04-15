/* ═══════════════════════════════════════════════════════════════
   OSCP Helper — Main Application Logic
   ═══════════════════════════════════════════════════════════════ */

// ── State ──
const STORAGE_KEY = 'oscp-helper-state';
const CHECKLIST_KEY = 'oscp-helper-checklists';
const state = {
    activeTab: 's1',
    lhost: '',
    lport: '4444',
    standalones: {
        s1: { ip: '', os: 'linux', selectedPorts: [], notes: '' },
        s2: { ip: '', os: 'linux', selectedPorts: [], notes: '' },
        s3: { ip: '', os: 'linux', selectedPorts: [], notes: '' }
    },
    ad: {
        domain: '',
        dcIp: '',
        credentials: [],
        notes: ''
    },
    methodology: {
        activeMethod: 'linux'
    }
};

// Checklist state (separate for cleanliness)
let checklistState = {};

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
    loadState();
    loadChecklistState();
    initTabs();
    initGlobalInputs();
    initStandalones();
    initAD();
    initRevShellModal();
    initScratchpadModal();
    initPortSearch();
    initMethodologyTab();
    initWalkthroughModal();
    updateTabIndicator();
});

// ═══════════════════════════════════════════
// PERSISTENCE
// ═══════════════════════════════════════════
function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { }
}

function loadState() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (!saved) return;
        state.activeTab = saved.activeTab || 's1';
        state.lhost = saved.lhost || '';
        state.lport = saved.lport || '4444';
        if (saved.standalones) {
            ['s1', 's2', 's3'].forEach(id => {
                if (saved.standalones[id]) {
                    state.standalones[id] = { ...state.standalones[id], ...saved.standalones[id] };
                }
            });
        }
        if (saved.ad) {
            state.ad = { ...state.ad, ...saved.ad };
            if (!Array.isArray(state.ad.credentials)) state.ad.credentials = [];
        }
        if (saved.methodology) {
            state.methodology = { ...state.methodology, ...saved.methodology };
        }
    } catch (e) { }
}

function saveChecklistState() {
    try { localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checklistState)); } catch (e) { }
}

function loadChecklistState() {
    try {
        const saved = JSON.parse(localStorage.getItem(CHECKLIST_KEY));
        if (saved) checklistState = saved;
    } catch (e) { }
}

// ═══════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════
function initTabs() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            state.activeTab = tab;
            saveState();
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            document.getElementById(`panel-${tab}`).classList.add('active');
            updateTabIndicator();
        });
    });
    // Restore active tab
    const activeBtn = document.querySelector(`[data-tab="${state.activeTab}"]`);
    if (activeBtn) activeBtn.click();
}

function updateTabIndicator() {
    const activeBtn = document.querySelector('.tab-btn.active');
    const indicator = document.getElementById('tab-indicator');
    if (activeBtn && indicator) {
        indicator.style.width = activeBtn.offsetWidth + 'px';
        indicator.style.left = activeBtn.offsetLeft + 'px';
    }
}
window.addEventListener('resize', updateTabIndicator);

// ═══════════════════════════════════════════
// GLOBAL INPUTS
// ═══════════════════════════════════════════
function initGlobalInputs() {
    const lhostInput = document.getElementById('input-lhost');
    const lportInput = document.getElementById('input-lport');
    lhostInput.value = state.lhost;
    lportInput.value = state.lport;
    lhostInput.addEventListener('input', () => { state.lhost = lhostInput.value; saveState(); renderAllCommands(); });
    lportInput.addEventListener('input', () => { state.lport = lportInput.value; saveState(); renderAllCommands(); });
}

// ═══════════════════════════════════════════
// STANDALONE TABS
// ═══════════════════════════════════════════
function initStandalones() {
    ['s1', 's2', 's3'].forEach(id => {
        const s = state.standalones[id];
        // IP input
        const ipInput = document.getElementById(`input-ip-${id}`);
        ipInput.value = s.ip;
        ipInput.addEventListener('input', () => { s.ip = ipInput.value; saveState(); renderStandaloneCommands(id); });
        // OS toggle
        const toggle = document.getElementById(`os-toggle-${id}`);
        toggle.querySelectorAll('.os-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.os === s.os);
            btn.addEventListener('click', () => {
                s.os = btn.dataset.os;
                toggle.querySelectorAll('.os-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                saveState();
                renderStandaloneCommands(id);
            });
        });
        // Port grid
        renderPortGrid(id);
        // Initial render
        renderStandaloneCommands(id);
    });
}

function renderPortGrid(tabId) {
    const grid = document.getElementById(`port-grid-${tabId}`);
    const s = state.standalones[tabId];
    grid.innerHTML = '';
    Object.entries(PORT_COMMANDS).forEach(([port, data]) => {
        const btn = document.createElement('button');
        btn.className = 'port-btn' + (s.selectedPorts.includes(parseInt(port)) ? ' active' : '');
        btn.innerHTML = `<span class="port-number">${port}</span><span class="port-name">${data.name}</span>`;
        btn.addEventListener('click', () => {
            const p = parseInt(port);
            const idx = s.selectedPorts.indexOf(p);
            if (idx >= 0) s.selectedPorts.splice(idx, 1);
            else s.selectedPorts.push(p);
            btn.classList.toggle('active');
            saveState();
            renderStandaloneCommands(tabId);
        });
        grid.appendChild(btn);
    });
}

function renderStandaloneCommands(tabId) {
    const s = state.standalones[tabId];
    const container = document.getElementById(`commands-${tabId}`);
    const privescContainer = document.getElementById(`privesc-${tabId}`);
    let html = '';

    // Port-specific commands
    s.selectedPorts.sort((a, b) => a - b).forEach(port => {
        const data = PORT_COMMANDS[port];
        if (!data) return;
        html += `<div class="command-card">
            <div class="card-header"><span class="card-port">${port}</span> ${data.name}</div>
            <div class="card-commands">${data.commands.map(c => renderCmd(c, s.ip, tabId)).join('')}</div>
        </div>`;
    });

    // OS-Agnostic utilities
    COMMANDS_AGNOSTIC.forEach(group => {
        html += `<div class="command-card">
            <div class="card-header">${group.category}</div>
            <div class="card-commands">${group.commands.map(c => renderCmd(c, s.ip, tabId)).join('')}</div>
        </div>`;
    });

    container.innerHTML = html;

    // OS-specific privesc
    const osCommands = s.os === 'linux' ? COMMANDS_LINUX : COMMANDS_WINDOWS;
    let privHtml = `<h2 class="section-title"><span class="title-accent">»</span> ${s.os === 'linux' ? '🐧 Linux' : '🪟 Windows'} Privilege Escalation</h2>`;
    osCommands.forEach(group => {
        privHtml += `<div class="command-card">
            <div class="card-header">${group.category}</div>
            <div class="card-commands">${group.commands.map(c => renderCmd(c, s.ip, tabId)).join('')}</div>
        </div>`;
    });
    privescContainer.innerHTML = privHtml;
}

function renderCmd(cmdObj, ip, context) {
    const finalCmd = replacePlaceholders(cmdObj.cmd, ip, context);
    return `<div class="cmd-row">
        <span class="cmd-label">${cmdObj.label}</span>
        <div class="cmd-block" onclick="copyCmd(this)">
            <code>${escapeHtml(finalCmd)}</code>
            <span class="copy-icon">📋</span>
        </div>
    </div>`;
}

function replacePlaceholders(cmd, ip, context) {
    let result = cmd;
    result = result.replace(/\{IP\}/g, ip || '{IP}');
    result = result.replace(/\{LHOST\}/g, state.lhost || '{LHOST}');
    result = result.replace(/\{LPORT\}/g, state.lport || '{LPORT}');
    // For standalone tabs, use a generic user/pass placeholder
    result = result.replace(/\{USER\}/g, '{USER}');
    result = result.replace(/\{PASS\}/g, '{PASS}');
    result = result.replace(/\{HASH\}/g, '{HASH}');
    result = result.replace(/\{DOMAIN\}/g, state.ad.domain || '{DOMAIN}');
    result = result.replace(/\{SHARE\}/g, '{SHARE}');
    result = result.replace(/\{SERVICE\}/g, '{SERVICE}');
    result = result.replace(/\{SSID\}/g, '{SSID}');
    return result;
}

function renderAllCommands() {
    ['s1', 's2', 's3'].forEach(renderStandaloneCommands);
    renderADPhases();
}

// ═══════════════════════════════════════════
// ACTIVE DIRECTORY TAB
// ═══════════════════════════════════════════
function initAD() {
    const domainInput = document.getElementById('input-domain');
    const dcIpInput = document.getElementById('input-dc-ip');
    domainInput.value = state.ad.domain;
    dcIpInput.value = state.ad.dcIp;
    domainInput.addEventListener('input', () => { state.ad.domain = domainInput.value; saveState(); renderADPhases(); });
    dcIpInput.addEventListener('input', () => { state.ad.dcIp = dcIpInput.value; saveState(); renderADPhases(); });


    // Add credential button
    document.getElementById('cred-add-btn').addEventListener('click', addCredential);

    // Render existing credentials
    renderCredentials();
    renderADPhases();
}

function addCredential() {
    state.ad.credentials.push({ username: '', password: '', type: 'password' });
    saveState();
    renderCredentials();
    renderADPhases();
}

function removeCredential(index) {
    state.ad.credentials.splice(index, 1);
    saveState();
    renderCredentials();
    renderADPhases();
}

function renderCredentials() {
    const list = document.getElementById('cred-list');
    if (state.ad.credentials.length === 0) {
        list.innerHTML = '<div class="cred-empty">No credentials added. Click <strong>+ Add Credential</strong> to start.</div>';
        return;
    }
    list.innerHTML = state.ad.credentials.map((cred, i) => `
        <div class="cred-entry" data-index="${i}">
            <div class="cred-fields">
                <div class="cred-field">
                    <label>👤 Username</label>
                    <input type="text" class="cred-input" data-field="username" data-index="${i}" value="${escapeAttr(cred.username)}" placeholder="jdoe" spellcheck="false">
                </div>
                <div class="cred-field">
                    <label>🔑 ${cred.type === 'hash' ? 'NTLM Hash' : 'Password'}</label>
                    <input type="text" class="cred-input" data-field="password" data-index="${i}" value="${escapeAttr(cred.password)}" placeholder="${cred.type === 'hash' ? 'aad3b435...' : 'P@ssw0rd'}" spellcheck="false">
                </div>
                <div class="cred-field cred-type-field">
                    <label>Type</label>
                    <select class="cred-select" data-index="${i}">
                        <option value="password" ${cred.type === 'password' ? 'selected' : ''}>Password</option>
                        <option value="hash" ${cred.type === 'hash' ? 'selected' : ''}>NTLM Hash</option>
                    </select>
                </div>
            </div>
            <button class="cred-remove-btn" data-index="${i}" title="Remove credential">&times;</button>
        </div>
    `).join('');

    // Bind events
    list.querySelectorAll('.cred-input').forEach(input => {
        input.addEventListener('input', () => {
            const idx = parseInt(input.dataset.index);
            state.ad.credentials[idx][input.dataset.field] = input.value;
            saveState();
            renderADPhases();
        });
    });
    list.querySelectorAll('.cred-select').forEach(sel => {
        sel.addEventListener('change', () => {
            const idx = parseInt(sel.dataset.index);
            state.ad.credentials[idx].type = sel.value;
            saveState();
            renderCredentials();
            renderADPhases();
        });
    });
    list.querySelectorAll('.cred-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => removeCredential(parseInt(btn.dataset.index)));
    });
}

function renderADPhases() {
    const container = document.getElementById('ad-phases');
    let html = '';
    AD_PHASES.forEach(phase => {
        html += `<div class="ad-phase">
            <div class="phase-header" onclick="this.parentElement.classList.toggle('collapsed')">
                <h3>${phase.title}</h3>
                <span class="phase-desc">${phase.description}</span>
                <span class="phase-toggle">▾</span>
            </div>
            <div class="phase-body">`;
        if (phase.usesCreds && state.ad.credentials.length > 0) {
            state.ad.credentials.forEach((cred, ci) => {
                if (!cred.username) return;
                html += `<div class="cred-cmd-group"><div class="cred-cmd-label">🔑 ${escapeHtml(cred.username)}</div>`;
                phase.commands.forEach(c => {
                    html += renderADCmd(c, cred);
                });
                html += `</div>`;
            });
        } else if (phase.usesCreds) {
            html += '<div class="cred-empty-hint">Add credentials above to generate commands for this phase.</div>';
        }
        if (!phase.usesCreds) {
            phase.commands.forEach(c => { html += renderADCmd(c, null); });
        }
        html += `</div></div>`;
    });
    container.innerHTML = html;
}

function renderADCmd(cmdObj, cred) {
    const finalCmd = replaceADPlaceholders(cmdObj.cmd, cred);
    return `<div class="cmd-row">
        <span class="cmd-label">${cmdObj.label}</span>
        <div class="cmd-block" onclick="copyCmd(this)">
            <code>${escapeHtml(finalCmd)}</code>
            <span class="copy-icon">📋</span>
        </div>
    </div>`;
}

function replaceADPlaceholders(cmd, cred) {
    let result = cmd;
    result = result.replace(/\{DC_IP\}/g, state.ad.dcIp || '{DC_IP}');
    result = result.replace(/\{DOMAIN\}/g, state.ad.domain || '{DOMAIN}');
    result = result.replace(/\{LHOST\}/g, state.lhost || '{LHOST}');
    result = result.replace(/\{LPORT\}/g, state.lport || '{LPORT}');
    if (cred) {
        result = result.replace(/\{USER\}/g, cred.username || '{USER}');
        result = result.replace(/\{PASS\}/g, cred.password || '{PASS}');
        // NXC and evil-winrm use -H for NTLM hash, not -p
        if (cred.type === 'hash') {
            result = result.replace(/ -p /g, ' -H ');
        }
    }
    return result;
}

// ═══════════════════════════════════════════
// PORT SEARCH (Walkthrough Lookup)
// ═══════════════════════════════════════════
function initPortSearch() {
    const input = document.getElementById('input-port-search');
    const results = document.getElementById('search-results');
    let debounceTimer;

    input.addEventListener('input', () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const query = input.value.trim();
            if (query.length === 0) {
                results.classList.remove('active');
                results.innerHTML = '';
                return;
            }
            const matches = searchWalkthroughs(query);
            if (matches.length === 0) {
                results.innerHTML = '<div class="search-no-result">No matching labs found</div>';
                results.classList.add('active');
                return;
            }
            results.innerHTML = matches.slice(0, 12).map(lab => `
                <div class="search-result-item" onclick="openWalkthroughModal('${escapeAttr(lab.name)}')">
                    <div class="search-result-header">
                        <span class="search-result-name">${escapeHtml(lab.name)}</span>
                        <span class="search-result-badge badge-${lab.type}">${lab.type.toUpperCase()}</span>
                        <span class="search-result-platform">${lab.platform}</span>
                    </div>
                    <div class="search-result-ports">${lab.ports.map(p => `<span class="search-port-tag">${p}</span>`).join('')}</div>
                </div>
            `).join('') + (matches.length > 12 ? `<div class="search-more">+ ${matches.length - 12} more results — <a href="#" onclick="openFullSearchModal('${escapeAttr(query)}'); return false;">View all</a></div>` : '');
            results.classList.add('active');
        }, 200);
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
            openFullSearchModal(input.value.trim());
        }
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-wrapper')) {
            results.classList.remove('active');
        }
    });
}

function openFullSearchModal(query) {
    const matches = searchWalkthroughs(query);
    const modal = document.getElementById('walkthrough-modal');
    const title = document.getElementById('walkthrough-modal-title');
    const body = document.getElementById('walkthrough-body');

    title.textContent = `🔎 Results for "${query}" (${matches.length} labs)`;

    if (matches.length === 0) {
        body.innerHTML = '<div class="search-empty">No matching lab walkthroughs found.</div>';
    } else {
        body.innerHTML = matches.map(lab => `
            <div class="walkthrough-card">
                <div class="walkthrough-header">
                    <h3 class="walkthrough-name">${escapeHtml(lab.name)}</h3>
                    <div class="walkthrough-badges">
                        <span class="search-result-badge badge-${lab.type}">${lab.type.toUpperCase()}</span>
                        <span class="search-result-badge badge-platform">${lab.platform}</span>
                    </div>
                </div>
                <div class="walkthrough-ports">
                    <span class="walkthrough-label">Ports:</span>
                    ${lab.ports.map(p => `<span class="search-port-tag">${p}</span>`).join('')}
                </div>
                <div class="walkthrough-services">
                    <span class="walkthrough-label">Services:</span>
                    ${lab.services.map(s => `<span class="walkthrough-service-tag">${s}</span>`).join('')}
                </div>
                <div class="walkthrough-techniques">
                    <span class="walkthrough-label">Techniques:</span>
                    ${lab.techniques.map(t => `<span class="walkthrough-tech-tag">${t}</span>`).join('')}
                </div>
                ${lab.tags.length ? `<div class="walkthrough-tags">${lab.tags.map(t => `<span class="walkthrough-tag">#${t}</span>`).join('')}</div>` : ''}
            </div>
        `).join('');
    }

    modal.classList.add('active');
    document.getElementById('search-results').classList.remove('active');
}

function openWalkthroughModal(name) {
    openFullSearchModal(name);
}

function initWalkthroughModal() {
    const modal = document.getElementById('walkthrough-modal');
    const closeBtn = document.getElementById('walkthrough-close');
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
}

// ═══════════════════════════════════════════
// METHODOLOGY TAB (Checklists)
// ═══════════════════════════════════════════
function initMethodologyTab() {
    // Sub-tab buttons
    document.querySelectorAll('.method-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            state.methodology.activeMethod = btn.dataset.method;
            saveState();
            document.querySelectorAll('.method-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMethodologyChecklist();
        });
    });

    // Reset button
    document.getElementById('method-reset-btn').addEventListener('click', () => {
        if (confirm('Reset ALL checklist progress? This cannot be undone.')) {
            checklistState = {};
            saveChecklistState();
            renderMethodologyChecklist();
        }
    });

    // Restore active method
    const activeMethodBtn = document.querySelector(`[data-method="${state.methodology.activeMethod}"]`);
    if (activeMethodBtn) {
        document.querySelectorAll('.method-tab-btn').forEach(b => b.classList.remove('active'));
        activeMethodBtn.classList.add('active');
    }

    renderMethodologyChecklist();
}

function renderMethodologyChecklist() {
    const container = document.getElementById('methodology-content');
    const methodKey = state.methodology.activeMethod;
    const checklist = METHODOLOGY_CHECKLISTS[methodKey];

    if (!checklist) {
        container.innerHTML = '<p>Checklist not found.</p>';
        return;
    }

    // Count progress
    let totalItems = 0;
    let checkedItems = 0;
    checklist.sections.forEach((section, si) => {
        section.items.forEach((item, ii) => {
            totalItems++;
            const key = `${methodKey}-${si}-${ii}`;
            if (checklistState[key]) checkedItems++;
        });
    });
    const progress = totalItems > 0 ? Math.round((checkedItems / totalItems) * 100) : 0;

    let html = `
        <div class="checklist-progress-bar">
            <div class="checklist-progress-fill" style="width: ${progress}%"></div>
            <span class="checklist-progress-text">${checkedItems}/${totalItems} — ${progress}%</span>
        </div>
    `;

    checklist.sections.forEach((section, si) => {
        // Count section progress
        let sectionTotal = section.items.length;
        let sectionChecked = 0;
        section.items.forEach((item, ii) => {
            const key = `${methodKey}-${si}-${ii}`;
            if (checklistState[key]) sectionChecked++;
        });
        const sectionDone = sectionChecked === sectionTotal;

        html += `
            <div class="checklist-section ${sectionDone ? 'section-complete' : ''}">
                <div class="checklist-section-header" onclick="this.parentElement.classList.toggle('collapsed')">
                    <h3>${section.name}</h3>
                    <span class="checklist-section-count">${sectionChecked}/${sectionTotal}</span>
                    <span class="phase-toggle">▾</span>
                </div>
                <div class="checklist-section-body">
        `;

        section.items.forEach((item, ii) => {
            const key = `${methodKey}-${si}-${ii}`;
            const checked = checklistState[key] || false;
            html += `
                <label class="checklist-item ${checked ? 'checked' : ''}" data-key="${key}">
                    <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleChecklistItem('${key}', this)">
                    <span class="checklist-item-text">${escapeHtml(item)}</span>
                </label>
            `;
        });

        html += `</div></div>`;
    });

    container.innerHTML = html;
}

function toggleChecklistItem(key, checkbox) {
    checklistState[key] = checkbox.checked;
    saveChecklistState();
    // Update visual state without full re-render
    const label = checkbox.closest('.checklist-item');
    if (label) {
        label.classList.toggle('checked', checkbox.checked);
    }
    // Update progress bar and section counts
    renderMethodologyChecklist();
}

// ═══════════════════════════════════════════
// REVERSE SHELL MODAL
// ═══════════════════════════════════════════
function initRevShellModal() {
    const modal = document.getElementById('revshell-modal');
    const openBtn = document.getElementById('revshell-btn');
    const closeBtn = document.getElementById('revshell-close');

    openBtn.addEventListener('click', () => {
        renderRevShells();
        modal.classList.add('active');
    });
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('active'); });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.getElementById('revshell-modal').classList.remove('active');
            document.getElementById('walkthrough-modal').classList.remove('active');
            closeScratchpad();
        }
    });
}

function renderRevShells() {
    const body = document.getElementById('revshell-body');
    let html = '';
    Object.entries(REVERSE_SHELLS).forEach(([category, shells]) => {
        html += `<div class="revshell-category">
            <h3>${category}</h3>
            ${shells.map(s => {
                const cmd = s.cmd.replace(/\{LHOST\}/g, state.lhost || '{LHOST}').replace(/\{LPORT\}/g, state.lport || '{LPORT}');
                return `<div class="cmd-row">
                    <span class="cmd-label">${s.label}</span>
                    <div class="cmd-block" onclick="copyCmd(this)">
                        <code>${escapeHtml(cmd)}</code>
                        <span class="copy-icon">📋</span>
                    </div>
                </div>`;
            }).join('')}
        </div>`;
    });
    body.innerHTML = html;
}

// ═══════════════════════════════════════════
// CLIPBOARD & UTILS
// ═══════════════════════════════════════════
function copyCmd(el) {
    const code = el.querySelector('code');
    const text = code.textContent;
    navigator.clipboard.writeText(text).then(() => {
        showToast();
        el.classList.add('copied');
        setTimeout(() => el.classList.remove('copied'), 1200);
    }).catch(() => {
        // Fallback
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast();
    });
}

function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('active');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('active'), 2000);
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeAttr(str) {
    return (str || '').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// ═══════════════════════════════════════════
// SCRATCHPAD MODAL
// ═══════════════════════════════════════════
const TAB_LABELS = { s1: 'Standalone 1', s2: 'Standalone 2', s3: 'Standalone 3', ad: 'Active Directory', methodology: 'Methodology' };

function initScratchpadModal() {
    const fab = document.getElementById('scratchpad-fab');
    const modal = document.getElementById('scratchpad-modal');
    const closeBtn = document.getElementById('scratchpad-close');
    const textarea = document.getElementById('scratchpad-textarea');

    fab.addEventListener('click', openScratchpad);
    closeBtn.addEventListener('click', closeScratchpad);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeScratchpad(); });

    textarea.addEventListener('input', () => {
        const tab = state.activeTab;
        if (tab === 'ad') {
            state.ad.notes = textarea.value;
        } else if (tab !== 'methodology') {
            state.standalones[tab].notes = textarea.value;
        }
        saveState();
    });
}

function openScratchpad() {
    const tab = state.activeTab;
    const title = document.getElementById('scratchpad-modal-title');
    const textarea = document.getElementById('scratchpad-textarea');
    const modal = document.getElementById('scratchpad-modal');

    title.textContent = `📝 ${TAB_LABELS[tab] || tab} — Scratchpad`;
    if (tab === 'ad') {
        textarea.value = state.ad.notes || '';
    } else if (tab !== 'methodology') {
        textarea.value = state.standalones[tab]?.notes || '';
    } else {
        textarea.value = '';
    }
    modal.classList.add('active');
    setTimeout(() => textarea.focus(), 100);
}

function closeScratchpad() {
    document.getElementById('scratchpad-modal').classList.remove('active');
}
