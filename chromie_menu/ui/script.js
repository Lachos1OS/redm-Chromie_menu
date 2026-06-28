'use strict';

// ── STATE ──────────────────────────────────────────────────

var allOptions    = [];
var filteredOpts  = [];
var currentPage   = 1;
var pageSize      = 8;
var isSearchable  = false;

// ── UTILS ─────────────────────────────────────────────────

function el(id) { return document.getElementById(id); }

function sendToLua(event, data) {
    fetch('https://' + GetParentResourceName() + '/' + event, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data || {}),
    });
}

// ── OPEN MENU ─────────────────────────────────────────────

function openMenu(data) {
    allOptions   = data.options || [];
    filteredOpts = allOptions.slice();
    currentPage  = 1;
    pageSize     = data.pageSize || 8;
    isSearchable = data.searchable || false;

    // Header
    el('menu-title').textContent = data.title || 'Menu';

    if (data.subtitle) {
        el('menu-subtitle').textContent = data.subtitle;
        el('menu-subtitle').style.display = 'block';
    } else {
        el('menu-subtitle').style.display = 'none';
    }

    if (data.icon) {
        el('header-icon-el').className = data.icon;
        el('header-icon').style.display = 'flex';
    } else {
        el('header-icon').style.display = 'none';
    }

    // Search
    var searchWrap = el('search-wrap');
    if (isSearchable) {
        searchWrap.classList.remove('hidden');
        el('search-input').value = '';
        el('search-input').addEventListener('input', onSearch);
    } else {
        searchWrap.classList.add('hidden');
    }

    renderPage();

    el('menu-overlay').classList.remove('hidden');
}

// ── CLOSE MENU ────────────────────────────────────────────

function closeMenu() {
    el('menu-overlay').classList.add('hidden');
    allOptions    = [];
    filteredOpts  = [];
    currentPage   = 1;
    sendToLua('close', {});
}

// ── SEARCH ────────────────────────────────────────────────

function onSearch(e) {
    var query = e.target.value.toLowerCase().trim();
    if (query === '') {
        filteredOpts = allOptions.slice();
    } else {
        filteredOpts = allOptions.filter(function(opt) {
            return (opt.label && opt.label.toLowerCase().includes(query)) ||
                   (opt.description && opt.description.toLowerCase().includes(query));
        });
    }
    currentPage = 1;
    renderPage();
}

// ── RENDER ────────────────────────────────────────────────

function renderPage() {
    var list      = el('options-list');
    var totalPages = Math.max(1, Math.ceil(filteredOpts.length / pageSize));
    var start     = (currentPage - 1) * pageSize;
    var pageOpts  = filteredOpts.slice(start, start + pageSize);

    list.innerHTML = '';

    if (pageOpts.length === 0) {
        var empty = document.createElement('div');
        empty.className = 'empty-state';
        empty.textContent = 'No options found.';
        list.appendChild(empty);
    } else {
        pageOpts.forEach(function(opt, i) {
            list.appendChild(buildOption(opt, i));
        });
    }

    // Pagination
    var pag = el('pagination');
    if (totalPages > 1) {
        pag.classList.remove('hidden');
        el('page-num').textContent = currentPage + ' / ' + totalPages;
        el('prev-btn').disabled = currentPage <= 1;
        el('next-btn').disabled = currentPage >= totalPages;
    } else {
        pag.classList.add('hidden');
    }

    // Page info
    var pageInfo = el('page-info');
    if (totalPages > 1) {
        pageInfo.style.display = 'block';
        el('page-label').textContent = 'Page ' + currentPage + ' of ' + totalPages + ' (' + filteredOpts.length + ' options)';
    } else {
        pageInfo.style.display = 'none';
    }
}

// ── BUILD OPTION ──────────────────────────────────────────

function buildOption(opt, index) {
    var item = document.createElement('div');
    item.className = 'option-item';
    if (opt.danger)    item.classList.add('danger');
    if (opt.disabled)  item.classList.add('disabled');
    item.style.animationDelay = (index * 0.03) + 's';

    // Icon
    var iconWrap = document.createElement('div');
    iconWrap.className = 'option-icon';
    var iconEl = document.createElement('i');
    if (opt.icon) {
        iconEl.className = opt.icon;
    } else if (opt.danger) {
        iconEl.className = 'fas fa-exclamation-triangle';
    } else {
        iconEl.className = 'fas fa-chevron-right';
    }
    iconWrap.appendChild(iconEl);
    item.appendChild(iconWrap);

    // Text
    var text = document.createElement('div');
    text.className = 'option-text';

    var label = document.createElement('div');
    label.className = 'option-label';
    label.textContent = opt.label || '';
    text.appendChild(label);

    if (opt.description) {
        var desc = document.createElement('div');
        desc.className = 'option-desc';
        desc.textContent = opt.description;
        text.appendChild(desc);
    }
    item.appendChild(text);

    // Right side (badge + arrow)
    var right = document.createElement('div');
    right.className = 'option-right';

    if (opt.badge) {
        var badge = document.createElement('span');
        badge.className = 'option-badge badge-' + (opt.badgeColor || 'gold');
        badge.textContent = opt.badge;
        right.appendChild(badge);
    }

    if (opt.arrow !== false) {
        var arrow = document.createElement('i');
        arrow.className = 'fas fa-chevron-right option-arrow';
        right.appendChild(arrow);
    }

    item.appendChild(right);

    // Click
    if (!opt.disabled) {
        item.addEventListener('click', function() {
            selectOption(opt);
        });
    }

    return item;
}

function selectOption(opt) {
    sendToLua('select', { id: opt.id, option: opt });
}

// ── PAGINATION ────────────────────────────────────────────

function prevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderPage();
    }
}

function nextPage() {
    var totalPages = Math.ceil(filteredOpts.length / pageSize);
    if (currentPage < totalPages) {
        currentPage++;
        renderPage();
    }
}

// ── NOTIFICATIONS ─────────────────────────────────────────

var notifyIcons = {
    success: 'fas fa-check-circle',
    error:   'fas fa-times-circle',
    warning: 'fas fa-exclamation-triangle',
    info:    'fas fa-info-circle',
};

var notifyTitles = {
    success: 'Success',
    error:   'Error',
    warning: 'Warning',
    info:    'Notice',
};

function showNotify(data) {
    var container = el('notify-container');
    var type      = data.type || 'info';
    var duration  = data.duration || 4000;

    var toast = document.createElement('div');
    toast.className = 'notify-toast type-' + type;
    toast.style.setProperty('--dur', duration + 'ms');

    // Set progress bar duration
    toast.style.cssText += '--dur: ' + duration + 'ms;';
    var style = document.createElement('style');
    var id = 'nt_' + Date.now();
    toast.id = id;
    style.textContent = '#' + id + '::after { animation-duration: ' + duration + 'ms; }';
    document.head.appendChild(style);

    toast.innerHTML =
        '<div class="notify-icon-wrap"><i class="' + (notifyIcons[type] || notifyIcons.info) + '"></i></div>' +
        '<div class="notify-body">' +
            '<div class="notify-title">' + (notifyTitles[type] || 'Notice') + '</div>' +
            '<div class="notify-message">' + (data.message || '') + '</div>' +
        '</div>';

    container.appendChild(toast);

    setTimeout(function() {
        toast.classList.add('removing');
        setTimeout(function() {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
            if (style.parentNode) style.parentNode.removeChild(style);
        }, 300);
    }, duration);
}

// ── MESSAGE HANDLER ───────────────────────────────────────

window.addEventListener('message', function(e) {
    var action = e.data.action;
    var data   = e.data.data;

    if (action === 'openMenu')  openMenu(data);
    if (action === 'closeMenu') closeMenu();
    if (action === 'notify')    showNotify(data);
});

// Keyboard
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
});
