/**
 * Bike Showroom — Shared Navigation, Compare State, UI Helpers & Floating WhatsApp
 * Vanilla ES6+ | Works seamlessly over HTTP or file://
 */
(function () {
  const COMPARE_KEY = 'bikeShowroomCompare_v1';
  const COMPARE_INIT_KEY = 'bikeShowroomCompareInit_v1';
  const BOOKINGS_KEY = 'bikeShowroomBookings_v1';
  const CONTACTS_KEY = 'bikeShowroomContacts_v1';

  function currentPage() {
    const path = window.location.pathname.split('/').pop();
    return path || 'index.html';
  }

  function getCompareIds() {
    try {
      if (!localStorage.getItem(COMPARE_INIT_KEY)) {
        const defaults = ['veloce-r300', 'strada-nx-250', 'voltglide-evx'];
        localStorage.setItem(COMPARE_KEY, JSON.stringify(defaults));
        localStorage.setItem(COMPARE_INIT_KEY, '1');
        return defaults;
      }
      const raw = localStorage.getItem(COMPARE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
    } catch (_) {
      return ['veloce-r300', 'strada-nx-250'];
    }
  }

  function saveCompareIds(ids) {
    try {
      localStorage.setItem(COMPARE_INIT_KEY, '1');
      localStorage.setItem(COMPARE_KEY, JSON.stringify(ids.slice(0, 3)));
    } catch (_) {
      // Ignore storage errors in restricted environments
    }
    updateCompareBadges();
    window.dispatchEvent(new CustomEvent('compare:updated', { detail: { ids: ids.slice(0, 3) } }));
  }

  function toggleCompare(id) {
    const ids = getCompareIds();
    const index = ids.indexOf(id);
    const vehicle = (window.SHOWROOM_VEHICLES || []).find((v) => v.id === id);
    const label = vehicle ? vehicle.name : 'Vehicle';

    if (index > -1) {
      ids.splice(index, 1);
      saveCompareIds(ids);
      showToast(`${label} removed from comparison.`);
      return false;
    }

    if (ids.length >= 3) {
      showToast('You can compare up to 3 vehicles at a time. Remove one to add another.');
      return null;
    }

    ids.push(id);
    saveCompareIds(ids);
    showToast(`${label} added to comparison (${ids.length}/3).`);
    return true;
  }

  function removeFromCompare(id) {
    const ids = getCompareIds().filter((item) => item !== id);
    saveCompareIds(ids);
  }

  function setCompareSlot(slotIndex, vehicleId) {
    const ids = getCompareIds();
    if (!vehicleId) {
      ids.splice(slotIndex, 1);
      saveCompareIds(ids);
      return;
    }
    const existingIdx = ids.indexOf(vehicleId);
    if (existingIdx > -1 && existingIdx !== slotIndex) {
      showToast('That vehicle is already selected in another comparison slot.');
      return;
    }
    ids[slotIndex] = vehicleId;
    saveCompareIds(ids.filter(Boolean));
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('showroomToast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 2800);
  }

  function updateCompareBadges() {
    const ids = getCompareIds();
    document.querySelectorAll('[data-compare-count]').forEach((el) => {
      el.textContent = String(ids.length);
    });

    const tray = document.getElementById('compareTray');
    const trayText = document.getElementById('compareTrayText');
    if (tray && trayText) {
      const isComparePage = currentPage() === 'compare.html';
      if (ids.length > 0 && !isComparePage) {
        tray.classList.add('is-visible');
        trayText.innerHTML = `<strong>${ids.length}/3</strong> <span class="compare-tray__label-short">Compare</span><span class="compare-tray__label-full">selected for comparison</span>`;
      } else {
        tray.classList.remove('is-visible');
      }
    }

    document.querySelectorAll('[data-compare-btn]').forEach((btn) => {
      const id = btn.getAttribute('data-compare-btn');
      const active = ids.includes(id);
      btn.classList.toggle('btn--compare-active', active);
      btn.textContent = active ? 'Added ✓' : 'Compare';
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function isActive(pages) {
    return pages.includes(currentPage()) ? 'is-active' : '';
  }

  function injectHeader() {
    const host = document.getElementById('siteHeader');
    if (!host) return;

    const compareCount = getCompareIds().length;
    host.className = 'site-header';
    host.innerHTML = `
      <div class="container navbar">
        <a href="index.html" class="brand" aria-label="Bike Showroom Home">
          <span class="brand__mark" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="5.5" cy="17.5" r="3.5"></circle>
              <circle cx="18.5" cy="17.5" r="3.5"></circle>
              <path d="M15 6h2l3 7.5"></path>
              <path d="M5.5 17.5 10 9h5l-2.5 5H9"></path>
            </svg>
          </span>
          <span class="brand__text">Bike <span>Showroom</span></span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul class="nav-menu">
            <li class="nav-item">
              <a href="index.html" class="nav-link ${isActive(['index.html'])}">Home</a>
            </li>
            <li class="nav-item" data-dropdown>
              <a href="motorcycles.html" class="nav-link ${isActive(['motorcycles.html', 'all-bikes.html', 'electric.html', 'vehicle-details.html'])}">
                Motorcycles
                <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </a>
              <div class="dropdown-menu" role="menu">
                <a href="motorcycles.html" class="dropdown-link ${isActive(['motorcycles.html'])}">Motorcycles Lineup <span class="dropdown-tag">7</span></a>
                <a href="all-bikes.html" class="dropdown-link ${isActive(['all-bikes.html'])}">All Two-Wheelers <span class="dropdown-tag">11</span></a>
                <a href="electric.html" class="dropdown-link ${isActive(['electric.html'])}">Electric Two-Wheelers <span class="dropdown-tag">EV</span></a>
                <a href="all-bikes.html?category=sport" class="dropdown-link">Sport &amp; Performance</a>
                <a href="all-bikes.html?category=cruiser" class="dropdown-link">Cruiser &amp; Touring</a>
              </div>
            </li>
            <li class="nav-item">
              <a href="scooters.html" class="nav-link ${isActive(['scooters.html'])}">Scooters</a>
            </li>
            <li class="nav-item">
              <a href="compare.html" class="nav-link ${isActive(['compare.html'])}">
                Compare <span class="nav-badge" data-compare-count>${compareCount}</span>
              </a>
            </li>
            <li class="nav-item" data-dropdown>
              <button type="button" class="nav-link nav-dropdown-btn ${isActive(['about.html', 'contact.html', 'faq.html'])}" aria-expanded="false">
                Explore
                <svg class="nav-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
              </button>
              <div class="dropdown-menu" role="menu">
                <a href="about.html" class="dropdown-link ${isActive(['about.html'])}">About Us</a>
                <a href="contact.html" class="dropdown-link ${isActive(['contact.html'])}">Contact Us</a>
                <a href="faq.html" class="dropdown-link ${isActive(['faq.html'])}">Showroom FAQ</a>
                <a href="electric.html" class="dropdown-link ${isActive(['electric.html'])}">Electric Mobility</a>
              </div>
            </li>
          </ul>
        </nav>

        <div class="nav-actions">
          <a href="test-ride.html" class="btn btn--primary nav-test-ride">Test Ride</a>
          <button type="button" class="hamburger" id="mobileMenuBtn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
              <path d="M4 7h16M4 12h16M4 17h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <div class="mobile-drawer" id="mobileDrawer">
        <div class="container">
          <div class="mobile-nav-list">
            <a href="index.html" class="mobile-nav-link ${isActive(['index.html'])}">Home</a>
            <a href="all-bikes.html" class="mobile-nav-link ${isActive(['all-bikes.html'])}">All Bikes Catalog</a>
            <a href="motorcycles.html" class="mobile-nav-link ${isActive(['motorcycles.html'])}">Motorcycles</a>
            <a href="scooters.html" class="mobile-nav-link ${isActive(['scooters.html'])}">Scooters</a>
            <a href="electric.html" class="mobile-nav-link ${isActive(['electric.html'])}">Electric Two-Wheelers</a>
            <a href="compare.html" class="mobile-nav-link ${isActive(['compare.html'])}">Compare Bikes <span class="nav-badge" data-compare-count>${compareCount}</span></a>
            <span class="mobile-nav-group-label">Showroom Info</span>
            <a href="about.html" class="mobile-nav-link ${isActive(['about.html'])}">About Us</a>
            <a href="contact.html" class="mobile-nav-link ${isActive(['contact.html'])}">Contact Us</a>
            <a href="faq.html" class="mobile-nav-link ${isActive(['faq.html'])}">FAQ</a>
            <a href="test-ride.html" class="btn btn--primary" style="margin-top:0.75rem;">Book a Demo Test Ride</a>
          </div>
        </div>
      </div>
    `;
  }

  function injectFooterAndFloating() {
    const footer = document.getElementById('siteFooter');
    if (footer) {
      footer.className = 'site-footer';
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:0.9rem;">
                <span class="brand__mark" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6h2l3 7.5M5.5 17.5 10 9h5l-2.5 5H9"/></svg>
                </span>
                <span class="brand__text">Bike <span>Showroom</span></span>
              </a>
              <p style="font-size:0.9rem; color:#9FB0C0; max-width:34ch;">
                A fictional two-wheeler showroom experience showcasing illustrative motorcycles, scooters, electric mobility, and demo test-ride tools.
              </p>
              <div class="social-row" aria-label="Demo Social Links">
                <a href="#footer-social" class="social-btn" aria-label="Demo Instagram" onclick="window.ShowroomApp.showToast('Demo social link — Bike Showroom showcase only.'); return false;">IG</a>
                <a href="#footer-social" class="social-btn" aria-label="Demo YouTube" onclick="window.ShowroomApp.showToast('Demo social link — Bike Showroom showcase only.'); return false;">YT</a>
                <a href="#footer-social" class="social-btn" aria-label="Demo X" onclick="window.ShowroomApp.showToast('Demo social link — Bike Showroom showcase only.'); return false;">X</a>
                <a href="#footer-social" class="social-btn" aria-label="Demo LinkedIn" onclick="window.ShowroomApp.showToast('Demo social link — Bike Showroom showcase only.'); return false;">IN</a>
              </div>
            </div>

            <div>
              <h3 class="footer-heading">Vehicles</h3>
              <ul class="footer-links">
                <li><a href="all-bikes.html">All Bikes</a></li>
                <li><a href="motorcycles.html">Motorcycles</a></li>
                <li><a href="scooters.html">Scooters</a></li>
                <li><a href="electric.html">Electric Two-Wheelers</a></li>
                <li><a href="compare.html">Compare Bikes</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Showroom</h3>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="test-ride.html">Book a Test Ride</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="faq.html">FAQ</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-heading">Demo Showroom Contact</h3>
              <ul class="footer-links" style="color:#9FB0C0;">
                <li>42 Velocity Boulevard, Indiranagar,<br>Bengaluru, Karnataka 560038 (Demo Address)</li>
                <li>Phone: <a href="tel:+918000001234" style="color:var(--color-accent);">+91 80 0000 1234 (Demo)</a></li>
                <li>Email: <a href="mailto:hello@bikeshowroom-demo.example" style="color:var(--color-accent);">hello@bikeshowroom-demo.example</a></li>
                <li>Hours: Mon – Sun, 9:30 AM – 8:00 PM</li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; 2026 Bike Showroom. Fictional Demo Website — No real manufacturer or dealership affiliation.</p>
            <p>All prices &amp; specifications are illustrative demo placeholders.</p>
          </div>
        </div>
      `;
    }

    if (!document.getElementById('showroomToast')) {
      const toast = document.createElement('div');
      toast.id = 'showroomToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    if (!document.getElementById('compareTray')) {
      const tray = document.createElement('div');
      tray.id = 'compareTray';
      tray.className = 'compare-tray';
      tray.innerHTML = `
        <span class="compare-tray__info" id="compareTrayText"></span>
        <a href="compare.html" class="btn btn--primary btn--sm">Compare Now</a>
      `;
      document.body.appendChild(tray);
    }

    if (!document.getElementById('whatsappFloat')) {
      const wa = document.createElement('div');
      wa.id = 'whatsappFloat';
      wa.className = 'whatsapp-float';
      wa.innerHTML = `
        <span class="whatsapp-tooltip" role="tooltip">Chat with our showroom</span>
        <a
          href="https://wa.me/919000000000?text=Hello%20Bike%20Showroom%20(Demo)%2C%20I%20would%20like%20to%20know%20more%20about%20your%20demo%20two-wheelers."
          target="_blank"
          rel="noopener noreferrer"
          class="whatsapp-btn"
          aria-label="Chat with our showroom on WhatsApp (Demo Number)"
          title="Chat with our showroom"
        >
          <svg width="28" height="28" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
            <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.47 1.71 6.41L3.1 28.9l6.65-1.74A12.74 12.74 0 0 0 16.01 28.8c7.06 0 12.8-5.73 12.8-12.8 0-7.07-5.74-12.8-12.8-12.8zm0 23.43c-1.99 0-3.93-.53-5.63-1.54l-.4-.24-3.95 1.03 1.06-3.85-.26-.4a10.6 10.6 0 0 1-1.63-5.63c0-5.85 4.76-10.6 10.61-10.6 5.84 0 10.6 4.75 10.6 10.6 0 5.86-4.76 10.63-10.6 10.63zm5.82-7.95c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.58-.94-.84-1.58-1.88-1.76-2.2-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.1-1.12 2.67 0 1.57 1.15 3.09 1.31 3.31.16.21 2.26 3.45 5.47 4.84.76.33 1.36.52 1.82.67.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.15-1.52.27-.75.27-1.39.19-1.52-.08-.14-.29-.22-.61-.38z"/>
          </svg>
        </a>
      `;
      document.body.appendChild(wa);
    }
  }

  function wireHeaderInteractions() {
    const header = document.getElementById('siteHeader');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');

    const handleScroll = () => {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener('click', () => {
        const open = drawer.classList.toggle('is-open');
        mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    document.querySelectorAll('[data-dropdown]').forEach((item) => {
      const btn = item.querySelector('.nav-dropdown-btn');
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !item.classList.contains('is-open');
          document.querySelectorAll('[data-dropdown].is-open').forEach((other) => other.classList.remove('is-open'));
          item.classList.toggle('is-open', willOpen);
          btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        });
      }
    });

    document.addEventListener('click', () => {
      document.querySelectorAll('[data-dropdown].is-open').forEach((item) => {
        item.classList.remove('is-open');
        const btn = item.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('[data-dropdown].is-open').forEach((item) => item.classList.remove('is-open'));
        if (drawer && drawer.classList.contains('is-open')) {
          drawer.classList.remove('is-open');
          if (mobileBtn) mobileBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  }

  function renderVehicleCard(v) {
    const inCompare = getCompareIds().includes(v.id);
    const capacityLabel = v.fuelType === 'Electric' ? 'Motor' : 'Engine';
    return `
      <article class="vehicle-card" data-vehicle-id="${v.id}">
        <a href="vehicle-details.html?id=${encodeURIComponent(v.id)}" class="vehicle-card__media">
          <img src="${v.image}" alt="${v.name} — ${v.category} demo visual" loading="lazy">
        </a>
        <div class="vehicle-card__body">
          <div class="vehicle-card__badges">
            <span class="badge badge--category">${v.category}</span>
            <span class="badge badge--fuel">${v.fuelType}</span>
          </div>
          <h3 class="vehicle-card__title">
            <a href="vehicle-details.html?id=${encodeURIComponent(v.id)}">${v.name}</a>
          </h3>
          <p class="vehicle-card__style">${v.ridingStyle} • ${v.type}</p>
          <div class="spec-mini-grid">
            <div class="spec-mini-item">
              <span>${capacityLabel}</span>
              <strong>${v.engineDisplay}</strong>
            </div>
            <div class="spec-mini-item">
              <span>Fuel</span>
              <strong>${v.fuelType}</strong>
            </div>
            <div class="spec-mini-item">
              <span>Gearbox</span>
              <strong>${v.transmission.split(' ')[0]}</strong>
            </div>
          </div>
          <div class="vehicle-card__price-row">
            <span class="price-label">Demo Starting Price</span>
            <span class="price-value">${window.formatINR(v.price)}</span>
          </div>
          <div class="vehicle-card__actions">
            <a href="vehicle-details.html?id=${encodeURIComponent(v.id)}" class="btn btn--dark btn--sm">View Details</a>
            <button
              type="button"
              class="btn btn--outline btn--sm ${inCompare ? 'btn--compare-active' : ''}"
              data-compare-btn="${v.id}"
              aria-pressed="${inCompare ? 'true' : 'false'}"
            >${inCompare ? 'Added ✓' : 'Compare'}</button>
          </div>
        </div>
      </article>
    `;
  }

  function renderCompareTable(container, ids, showRemove = true) {
    if (!container) return;
    const vehicles = ids
      .map((id) => (window.SHOWROOM_VEHICLES || []).find((v) => v.id === id))
      .filter(Boolean);

    if (vehicles.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3>No Vehicles Selected for Comparison</h3>
          <p>Select up to 3 demo motorcycles or scooters using the dropdowns above or click "Compare" on any vehicle card.</p>
          <a href="all-bikes.html" class="btn btn--primary">Browse All Demo Bikes</a>
        </div>
      `;
      return;
    }

    const rows = [
      { label: 'Demo Starting Price', key: (v) => `<strong>${window.formatINR(v.price)}</strong> <span style="font-size:0.76rem;color:var(--color-text-muted);display:block;">Demo Ex-Showroom</span>` },
      { label: 'Vehicle Type', key: (v) => `${v.type} (${v.category})` },
      { label: 'Engine / Motor Capacity', key: (v) => v.engineDisplay },
      { label: 'Mileage / Range (Illustrative)', key: (v) => v.mileage },
      { label: 'Fuel Type', key: (v) => v.fuelType },
      { label: 'Transmission', key: (v) => v.transmission },
      { label: 'Peak Output (Demo)', key: (v) => v.power },
      { label: 'Braking System', key: (v) => v.brakes },
      { label: 'Kerb Weight', key: (v) => v.kerbWeight },
      { label: 'Action', key: (v) => `<a href="vehicle-details.html?id=${encodeURIComponent(v.id)}" class="btn btn--dark btn--sm">View Details</a>` }
    ];

    container.innerHTML = `
      <div class="table-scroll">
        <table class="compare-table" aria-label="Demo Vehicle Specification Comparison">
          <thead>
            <tr>
              <th scope="col">Demo Specification</th>
              ${vehicles
                .map(
                  (v) => `
                <th scope="col">
                  <div class="compare-vehicle-head">
                    <img src="${v.image}" alt="${v.name} demo image">
                    <span>${v.name}</span>
                    ${
                      showRemove
                        ? `<button type="button" class="compare-remove-btn" data-remove-compare="${v.id}">Remove ✕</button>`
                        : ''
                    }
                  </div>
                </th>
              `
                )
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (row, idx) => `
              <tr class="${idx % 2 === 0 ? 'highlight-diff' : ''}">
                <th scope="row">${row.label}</th>
                ${vehicles.map((v) => `<td>${row.key(v)}</td>`).join('')}
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>
      </div>
    `;

    container.querySelectorAll('[data-remove-compare]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-remove-compare');
        removeFromCompare(id);
        showToast('Vehicle removed from comparison.');
      });
    });
  }

  function renderFaqAccordion(container, items) {
    if (!container) return;
    container.innerHTML = items
      .map(
        (item, index) => `
      <article class="faq-item ${index === 0 ? 'is-open' : ''}">
        <button type="button" class="faq-question" aria-expanded="${index === 0 ? 'true' : 'false'}">
          <span>${item.question}</span>
          <span class="faq-icon" aria-hidden="true">+</span>
        </button>
        <div class="faq-answer">
          <p>${item.answer}</p>
        </div>
      </article>
    `
      )
      .join('');

    container.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const isOpen = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
    });
  }

  function bindCompareButtons(root = document) {
    root.querySelectorAll('[data-compare-btn]').forEach((btn) => {
      if (btn.dataset.bound) return;
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => {
        toggleCompare(btn.getAttribute('data-compare-btn'));
      });
    });
  }

  function getStoredList(key) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function pushStoredItem(key, item) {
    const list = getStoredList(key);
    list.unshift(item);
    try {
      localStorage.setItem(key, JSON.stringify(list.slice(0, 10)));
    } catch (_) {
      // Ignore storage error
    }
    return list;
  }

  window.ShowroomApp = {
    BOOKINGS_KEY,
    CONTACTS_KEY,
    getCompareIds,
    toggleCompare,
    removeFromCompare,
    setCompareSlot,
    showToast,
    updateCompareBadges,
    renderVehicleCard,
    renderCompareTable,
    renderFaqAccordion,
    bindCompareButtons,
    getStoredList,
    pushStoredItem
  };

  document.addEventListener('DOMContentLoaded', () => {
    injectHeader();
    injectFooterAndFloating();
    wireHeaderInteractions();
    updateCompareBadges();
  });
})();
