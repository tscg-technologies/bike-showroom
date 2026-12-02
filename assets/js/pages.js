/**
 * Bike Showroom — Page Controllers (Home, Catalogs, Details, Compare, Test Ride, Contact, FAQ)
 */
(function () {
  const vehicles = () => window.SHOWROOM_VEHICLES || [];
  const categories = () => window.SHOWROOM_CATEGORIES || [];
  const styles = () => window.SHOWROOM_STYLES || [];
  const faqs = () => window.SHOWROOM_FAQS || [];

  function iconSvg(name) {
    const icons = {
      zap: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
      compass: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
      navigation: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>',
      shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      wind: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
      battery: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><path d="m11 9-2 3h4l-2 3"/></svg>'
    };
    return icons[name] || icons.zap;
  }

  /* ---------- HOME PAGE ---------- */
  function initHomePage() {
    const catGrid = document.getElementById('homeCategoryGrid');
    if (catGrid) {
      catGrid.innerHTML = categories()
        .map((cat) => {
          const count = vehicles().filter((v) => v.categorySlug === cat.slug).length;
          return `
            <a href="all-bikes.html?category=${encodeURIComponent(cat.slug)}" class="category-card">
              <span class="category-icon" aria-hidden="true">${iconSvg(cat.icon)}</span>
              <h3>${cat.name}</h3>
              <p>${cat.description}</p>
              <span class="category-count">${count} Demo ${count === 1 ? 'Model' : 'Models'} &rarr;</span>
            </a>
          `;
        })
        .join('');
    }

    const featuredGrid = document.getElementById('featuredMotorcyclesGrid');
    if (featuredGrid) {
      const list = vehicles()
        .filter((v) => v.type === 'Motorcycle' && v.featured)
        .slice(0, 6);
      featuredGrid.innerHTML = list.map(window.ShowroomApp.renderVehicleCard).join('');
      window.ShowroomApp.bindCompareButtons(featuredGrid);
    }

    const scooterGrid = document.getElementById('popularScootersGrid');
    if (scooterGrid) {
      const list = vehicles().filter((v) => v.popularScooter).slice(0, 3);
      scooterGrid.innerHTML = list.map(window.ShowroomApp.renderVehicleCard).join('');
      window.ShowroomApp.bindCompareButtons(scooterGrid);
    }

    const styleGrid = document.getElementById('ridingStyleGrid');
    if (styleGrid) {
      styleGrid.innerHTML = styles()
        .map(
          (st) => `
          <a href="all-bikes.html?style=${encodeURIComponent(st.name)}" class="style-card">
            <span class="style-card__num">${st.num}</span>
            <h3>${st.name}</h3>
            <p>${st.summary}</p>
            <span class="style-card__arrow">Explore Matches &rarr;</span>
          </a>
        `
        )
        .join('');
    }

    initCompareWidget('homeCompareSlots', 'homeCompareTable');

    const homeFaq = document.getElementById('homeFaqList');
    if (homeFaq) {
      window.ShowroomApp.renderFaqAccordion(homeFaq, faqs().slice(0, 5));
    }
  }

  /* ---------- COMPARE WIDGET (Shared by Home & Compare Page) ---------- */
  function initCompareWidget(slotsContainerId, tableContainerId) {
    const slotsEl = document.getElementById(slotsContainerId);
    const tableEl = document.getElementById(tableContainerId);
    if (!tableEl) return;

    function render() {
      const ids = window.ShowroomApp.getCompareIds();
      if (slotsEl) {
        slotsEl.innerHTML = [0, 1, 2]
          .map((slotIdx) => {
            const currentId = ids[slotIdx] || '';
            return `
              <div class="compare-slot">
                <label for="${slotsContainerId}_${slotIdx}">Demo Vehicle ${slotIdx + 1}</label>
                <select id="${slotsContainerId}_${slotIdx}" data-slot-index="${slotIdx}">
                  <option value="">-- Select a Vehicle --</option>
                  ${vehicles()
                    .map(
                      (v) =>
                        `<option value="${v.id}" ${v.id === currentId ? 'selected' : ''}>${v.name} (${window.formatINR(v.price)})</option>`
                    )
                    .join('')}
                </select>
              </div>
            `;
          })
          .join('');

        slotsEl.querySelectorAll('select').forEach((sel) => {
          sel.addEventListener('change', (e) => {
            const idx = Number(e.target.getAttribute('data-slot-index'));
            window.ShowroomApp.setCompareSlot(idx, e.target.value);
          });
        });
      }

      window.ShowroomApp.renderCompareTable(tableEl, ids, true);
    }

    render();
    window.addEventListener('compare:updated', render);
  }

  /* ---------- CATALOG PAGES ---------- */
  function initCatalogPage() {
    const grid = document.getElementById('catalogGrid');
    if (!grid) return;

    const lockedType = document.body.getAttribute('data-catalog-scope') || 'all'; // all | motorcycle | scooter | electric
    const searchInput = document.getElementById('filterSearch');
    const categorySelect = document.getElementById('filterCategory');
    const styleSelect = document.getElementById('filterStyle');
    const priceSelect = document.getElementById('filterPrice');
    const sortSelect = document.getElementById('filterSort');
    const countLabel = document.getElementById('catalogCount');
    const resetBtn = document.getElementById('resetFiltersBtn');

    // Populate style options if present
    if (styleSelect) {
      styles().forEach((st) => {
        const opt = document.createElement('option');
        opt.value = st.name;
        opt.textContent = st.name;
        styleSelect.appendChild(opt);
      });
    }

    // Apply URL query parameters
    const params = new URLSearchParams(window.location.search);
    if (categorySelect && params.get('category')) {
      categorySelect.value = params.get('category');
    }
    if (styleSelect && params.get('style')) {
      styleSelect.value = params.get('style');
    }
    if (searchInput && params.get('q')) {
      searchInput.value = params.get('q');
    }

    function filterAndRender() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const cat = categorySelect ? categorySelect.value : 'all';
      const st = styleSelect ? styleSelect.value : 'all';
      const priceRange = priceSelect ? priceSelect.value : 'all';
      const sortBy = sortSelect ? sortSelect.value : 'featured';

      let list = vehicles().filter((v) => {
        if (lockedType === 'motorcycle' && v.type !== 'Motorcycle') return false;
        if (lockedType === 'scooter' && v.type !== 'Scooter') return false;
        if (lockedType === 'electric' && v.fuelType !== 'Electric') return false;

        if (cat !== 'all' && v.categorySlug !== cat) return false;
        if (st !== 'all' && v.ridingStyle !== st) return false;

        if (priceRange === 'under-100k' && v.price >= 100000) return false;
        if (priceRange === '100k-225k' && (v.price < 100000 || v.price > 225000)) return false;
        if (priceRange === 'above-225k' && v.price <= 225000) return false;

        if (q) {
          const hay = `${v.name} ${v.category} ${v.ridingStyle} ${v.fuelType} ${v.engineDisplay} ${v.tagline}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (sortBy === 'price-asc') list = list.slice().sort((a, b) => a.price - b.price);
      else if (sortBy === 'price-desc') list = list.slice().sort((a, b) => b.price - a.price);
      else if (sortBy === 'engine-desc') list = list.slice().sort((a, b) => b.engineCc - a.engineCc);
      else if (sortBy === 'mileage-desc') list = list.slice().sort((a, b) => b.mileageNum - a.mileageNum);

      if (countLabel) {
        countLabel.textContent = `Showing ${list.length} demo ${list.length === 1 ? 'vehicle' : 'vehicles'}`;
      }

      if (list.length === 0) {
        grid.innerHTML = `
          <div class="empty-state" style="grid-column: 1 / -1;">
            <h3>No Demo Vehicles Match Your Filters</h3>
            <p>Try widening your price range, clearing the search term, or resetting all filters.</p>
            <button type="button" class="btn btn--primary" id="inlineResetBtn">Reset Filters</button>
          </div>
        `;
        const inlineBtn = document.getElementById('inlineResetBtn');
        if (inlineBtn) inlineBtn.addEventListener('click', resetAll);
        return;
      }

      grid.innerHTML = list.map(window.ShowroomApp.renderVehicleCard).join('');
      window.ShowroomApp.bindCompareButtons(grid);
    }

    function resetAll() {
      if (searchInput) searchInput.value = '';
      if (categorySelect) categorySelect.value = 'all';
      if (styleSelect) styleSelect.value = 'all';
      if (priceSelect) priceSelect.value = 'all';
      if (sortSelect) sortSelect.value = 'featured';
      filterAndRender();
    }

    [searchInput, categorySelect, styleSelect, priceSelect, sortSelect].forEach((el) => {
      if (!el) return;
      const evt = el.tagName === 'INPUT' ? 'input' : 'change';
      el.addEventListener(evt, filterAndRender);
    });

    if (resetBtn) resetBtn.addEventListener('click', resetAll);

    filterAndRender();
  }

  /* ---------- VEHICLE DETAILS PAGE ---------- */
  function initDetailsPage() {
    const root = document.getElementById('vehicleDetailsRoot');
    if (!root) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id') || 'veloce-r300';
    const v = vehicles().find((item) => item.id === id) || vehicles()[0];

    document.title = `${v.name} — Bike Showroom (Demo)`;
    const crumbName = document.getElementById('detailsBreadcrumbName');
    if (crumbName) crumbName.textContent = v.name;
    const bannerTitle = document.getElementById('detailsBannerTitle');
    if (bannerTitle) bannerTitle.textContent = v.name;
    const bannerSub = document.getElementById('detailsBannerSub');
    if (bannerSub) bannerSub.textContent = `${v.category} • ${v.ridingStyle} • Illustrative Demo Specifications`;

    const inCompare = window.ShowroomApp.getCompareIds().includes(v.id);

    root.innerHTML = `
      <div class="details-grid">
        <div>
          <div class="gallery-main">
            <img id="mainGalleryImg" src="${v.gallery[0]}" alt="${v.name} main view">
          </div>
          <div class="gallery-thumbs" id="galleryThumbs">
            ${v.gallery
              .map(
                (src, idx) => `
              <button type="button" class="gallery-thumb ${idx === 0 ? 'is-active' : ''}" data-thumb-src="${src}" aria-label="View angle ${idx + 1}">
                <img src="${src}" alt="${v.name} angle ${idx + 1}">
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="details-card">
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
            <span class="demo-pill">${v.category}</span>
            <span class="demo-pill">${v.fuelType}</span>
            <span class="demo-pill">Demo Spec Sheet</span>
          </div>
          <h2 style="font-family:var(--font-display);font-size:1.85rem;line-height:1.15;">${v.name}</h2>
          <p style="color:var(--color-text-muted);margin-top:0.35rem;">${v.tagline}</p>

          <div class="details-price-box">
            <span style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.05em;color:var(--color-text-muted);">Demo Starting Ex-Showroom Price</span>
            <strong>${window.formatINR(v.price)}</strong>
            <span style="font-size:0.8rem;color:var(--color-text-muted);">Illustrative pricing only • Not an official quote</span>
          </div>

          <div style="margin-bottom:1.25rem;">
            <span style="font-size:0.8rem;font-weight:700;text-transform:uppercase;color:var(--color-text-muted);">Demo Colour Options: <strong id="selectedColorName" style="color:var(--color-text);">${v.colors[0].name}</strong></span>
            <div class="swatch-row">
              ${v.colors
                .map(
                  (c, idx) => `
                <button type="button" class="swatch-btn ${idx === 0 ? 'is-active' : ''}" data-color-name="${c.name}">
                  <span class="swatch-dot" style="background:${c.hex};"></span>
                  <span>${c.name}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>

          <div style="margin-bottom:1.35rem;">
            <h3 style="font-family:var(--font-display);font-size:0.96rem;margin-bottom:0.5rem;">Key Demo Highlights</h3>
            <ul style="display:grid;gap:0.45rem;font-size:0.9rem;color:var(--color-text-muted);">
              ${v.highlights.map((h) => `<li>&#10003; ${h}</li>`).join('')}
            </ul>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;">
            <a href="test-ride.html?vehicle=${encodeURIComponent(v.id)}" class="btn btn--primary" style="flex:1 1 180px;">Book Demo Test Ride</a>
            <button
              type="button"
              class="btn btn--outline ${inCompare ? 'btn--compare-active' : ''}"
              data-compare-btn="${v.id}"
              style="flex:1 1 150px;"
            >${inCompare ? 'Added ✓' : 'Compare'}</button>
          </div>

          <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid var(--color-border);">
            <h3 style="font-family:var(--font-display);font-size:0.96rem;margin-bottom:0.65rem;">Illustrative Demo EMI Estimator</h3>
            <div class="form-grid-2">
              <div class="field">
                <label for="emiDown">Down Payment (₹)</label>
                <input id="emiDown" class="input" type="number" min="0" max="${v.price - 10000}" step="5000" value="${Math.round(v.price * 0.2)}">
              </div>
              <div class="field">
                <label for="emiMonths">Tenure (Months)</label>
                <select id="emiMonths" class="select">
                  <option value="12">12 Months</option>
                  <option value="24" selected>24 Months</option>
                  <option value="36">36 Months</option>
                </select>
              </div>
            </div>
            <p style="margin-top:0.75rem;font-size:0.9rem;">
              Estimated Demo Monthly Payment: <strong id="emiOutput" style="color:var(--color-secondary);font-size:1.1rem;"></strong>
              <span style="display:block;font-size:0.76rem;color:var(--color-text-muted);">Calculated at 9.5% p.a. illustrative demo rate.</span>
            </p>
          </div>
        </div>
      </div>

      <section style="margin-top:2.5rem;">
        <div class="section-header" style="margin-bottom:1.25rem;">
          <div>
            <span class="eyebrow">Technical Sheet</span>
            <h2 class="section-title" style="font-size:1.6rem;">Full Illustrative Specifications</h2>
          </div>
          <span class="demo-pill">Demo Data Only</span>
        </div>

        <div class="specs-table-grid">
          <div class="spec-card">
            <h3>Powertrain &amp; Performance</h3>
            <div class="spec-rows">
              <div class="spec-row"><span>${v.fuelType === 'Electric' ? 'Motor Capacity' : 'Engine Displacement'}</span><strong>${v.engineDisplay}</strong></div>
              <div class="spec-row"><span>Peak Power</span><strong>${v.power}</strong></div>
              <div class="spec-row"><span>Peak Torque</span><strong>${v.torque}</strong></div>
              <div class="spec-row"><span>Fuel Type</span><strong>${v.fuelType}</strong></div>
              <div class="spec-row"><span>Transmission</span><strong>${v.transmission}</strong></div>
              <div class="spec-row"><span>Mileage / Range</span><strong>${v.mileage}</strong></div>
              <div class="spec-row"><span>Top Speed (Illustrative)</span><strong>${v.topSpeed}</strong></div>
            </div>
          </div>

          <div class="spec-card">
            <h3>Chassis, Dimensions &amp; Tech</h3>
            <div class="spec-rows">
              <div class="spec-row"><span>Vehicle Category</span><strong>${v.category}</strong></div>
              <div class="spec-row"><span>Riding Style</span><strong>${v.ridingStyle}</strong></div>
              <div class="spec-row"><span>Braking System</span><strong>${v.brakes}</strong></div>
              <div class="spec-row"><span>Suspension</span><strong>${v.suspension}</strong></div>
              <div class="spec-row"><span>Kerb Weight</span><strong>${v.kerbWeight}</strong></div>
              <div class="spec-row"><span>Seat Height</span><strong>${v.seatHeight}</strong></div>
              <div class="spec-row"><span>${v.fuelType === 'Electric' ? 'Battery &amp; Charge' : 'Fuel Tank Capacity'}</span><strong>${v.fuelCapacity}</strong></div>
              <div class="spec-row"><span>Instrument Cluster</span><strong>${v.displayCluster}</strong></div>
            </div>
          </div>
        </div>
      </section>
    `;

    // Gallery thumbnail switcher
    const mainImg = document.getElementById('mainGalleryImg');
    root.querySelectorAll('.gallery-thumb').forEach((btn) => {
      btn.addEventListener('click', () => {
        mainImg.src = btn.getAttribute('data-thumb-src');
        root.querySelectorAll('.gallery-thumb').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    // Swatch switcher
    const colorNameEl = document.getElementById('selectedColorName');
    root.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        colorNameEl.textContent = btn.getAttribute('data-color-name');
        root.querySelectorAll('.swatch-btn').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
      });
    });

    // EMI calculator
    const downEl = document.getElementById('emiDown');
    const monthsEl = document.getElementById('emiMonths');
    const outEl = document.getElementById('emiOutput');
    const calcEmi = () => {
      const down = Math.min(Math.max(Number(downEl.value) || 0, 0), v.price);
      const principal = Math.max(v.price - down, 0);
      const n = Number(monthsEl.value) || 24;
      const r = 0.095 / 12;
      const emi = principal === 0 ? 0 : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
      outEl.textContent = window.formatINR(Math.round(emi)) + ' / month';
    };
    downEl.addEventListener('input', calcEmi);
    monthsEl.addEventListener('change', calcEmi);
    calcEmi();

    window.ShowroomApp.bindCompareButtons(root);

    // Related vehicles
    const relatedGrid = document.getElementById('relatedVehiclesGrid');
    if (relatedGrid) {
      const related = vehicles()
        .filter((item) => item.id !== v.id)
        .slice(0, 3);
      relatedGrid.innerHTML = related.map(window.ShowroomApp.renderVehicleCard).join('');
      window.ShowroomApp.bindCompareButtons(relatedGrid);
    }
  }

  /* ---------- COMPARE PAGE ---------- */
  function initComparePage() {
    initCompareWidget('comparePageSlots', 'comparePageTable');

    const clearBtn = document.getElementById('clearCompareBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        const ids = window.ShowroomApp.getCompareIds();
        if (ids.length === 0) return;
        ids.forEach((id) => window.ShowroomApp.removeFromCompare(id));
        window.ShowroomApp.showToast('Comparison list cleared.');
      });
    }

    const quickGrid = document.getElementById('compareQuickAddGrid');
    if (quickGrid) {
      quickGrid.innerHTML = vehicles().slice(0, 3).map(window.ShowroomApp.renderVehicleCard).join('');
      window.ShowroomApp.bindCompareButtons(quickGrid);
    }
  }

  /* ---------- TEST RIDE FORM PAGE ---------- */
  function initTestRidePage() {
    const form = document.getElementById('testRideForm');
    if (!form) return;

    const vehicleSelect = document.getElementById('trVehicle');
    const dateInput = document.getElementById('trDate');
    const savedListEl = document.getElementById('savedBookingsList');
    const successBox = document.getElementById('testRideSuccess');

    // Populate vehicle select
    if (vehicleSelect) {
      vehicles().forEach((v) => {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = `${v.name} — ${v.category} (${window.formatINR(v.price)})`;
        vehicleSelect.appendChild(opt);
      });

      const params = new URLSearchParams(window.location.search);
      const preselect = params.get('vehicle');
      if (preselect && vehicles().some((v) => v.id === preselect)) {
        vehicleSelect.value = preselect;
      }
    }

    // Set min date to today
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      if (!dateInput.value) dateInput.value = today;
    }

    function renderBookings() {
      if (!savedListEl) return;
      const bookings = window.ShowroomApp.getStoredList(window.ShowroomApp.BOOKINGS_KEY);
      if (bookings.length === 0) {
        savedListEl.innerHTML = '<p style="font-size:0.88rem;color:var(--color-text-muted);">No demo bookings saved in this browser yet.</p>';
        return;
      }
      savedListEl.innerHTML = bookings
        .map(
          (b, idx) => `
          <div class="booking-chip">
            <div>
              <strong>${b.vehicleName}</strong>
              <span style="display:block;font-size:0.78rem;color:var(--color-text-muted);">${b.date} • ${b.slot} • ${b.name}</span>
            </div>
            <button type="button" class="btn btn--outline btn--sm" data-del-booking="${idx}">Remove</button>
          </div>
        `
        )
        .join('');

      savedListEl.querySelectorAll('[data-del-booking]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-del-booking'));
          const list = window.ShowroomApp.getStoredList(window.ShowroomApp.BOOKINGS_KEY);
          list.splice(idx, 1);
          localStorage.setItem(window.ShowroomApp.BOOKINGS_KEY, JSON.stringify(list));
          renderBookings();
          window.ShowroomApp.showToast('Demo booking removed.');
        });
      });
    }

    function setError(id, msg) {
      const input = document.getElementById(id);
      const err = document.getElementById(id + 'Error');
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    }

    ['trName', 'trPhone', 'trEmail', 'trVehicle', 'trDate', 'trSlot', 'trLicence'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
        setError(id, '');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('trName').value.trim();
      const phone = document.getElementById('trPhone').value.trim();
      const email = document.getElementById('trEmail').value.trim();
      const vehicleId = vehicleSelect.value;
      const date = dateInput.value;
      const slot = document.getElementById('trSlot').value;
      const licence = document.getElementById('trLicence').checked;

      setError('trName', '');
      setError('trPhone', '');
      setError('trEmail', '');
      setError('trVehicle', '');
      setError('trDate', '');
      setError('trSlot', '');
      setError('trLicence', '');

      if (name.length < 2) {
        setError('trName', 'Please enter your full name (at least 2 characters).');
        valid = false;
      }
      if (!/^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''))) {
        setError('trPhone', 'Enter a valid 10-digit demo mobile number starting with 6–9.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('trEmail', 'Please enter a valid email address.');
        valid = false;
      }
      if (!vehicleId) {
        setError('trVehicle', 'Please select a preferred demo vehicle.');
        valid = false;
      }
      if (!date) {
        setError('trDate', 'Please select a preferred date.');
        valid = false;
      }
      if (!slot) {
        setError('trSlot', 'Please select a time slot.');
        valid = false;
      }
      if (!licence) {
        setError('trLicence', 'Please confirm you hold a valid learner or permanent riding licence.');
        valid = false;
      }

      if (!valid) return;

      const chosen = vehicles().find((v) => v.id === vehicleId);
      const entry = {
        name,
        phone,
        email,
        vehicleId,
        vehicleName: chosen ? chosen.name : vehicleId,
        date,
        slot,
        city: document.getElementById('trCity').value,
        createdAt: new Date().toISOString()
      };

      window.ShowroomApp.pushStoredItem(window.ShowroomApp.BOOKINGS_KEY, entry);
      renderBookings();

      if (successBox) {
        successBox.innerHTML = `<strong>Demo Test Ride Request Saved!</strong><br>Your fictional enquiry for <strong>${entry.vehicleName}</strong> on <strong>${entry.date} (${entry.slot})</strong> has been logged locally in this browser. No real dealership booking was made.`;
        successBox.classList.add('is-visible');
      }
      window.ShowroomApp.showToast('Demo test ride request saved!');
      form.reset();
      if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    });

    renderBookings();
  }

  /* ---------- CONTACT PAGE ---------- */
  function initContactPage() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const successBox = document.getElementById('contactSuccess');

    function setError(id, msg) {
      const input = document.getElementById(id);
      const err = document.getElementById(id + 'Error');
      if (input) input.classList.toggle('is-invalid', Boolean(msg));
      if (err) err.textContent = msg || '';
    }

    ['trName', 'trPhone', 'trEmail', 'trVehicle', 'trDate', 'trSlot', 'trLicence'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener(el.type === 'checkbox' || el.tagName === 'SELECT' ? 'change' : 'input', () => {
        setError(id, '');
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = document.getElementById('ctName').value.trim();
      const email = document.getElementById('ctEmail').value.trim();
      const topic = document.getElementById('ctTopic').value;
      const message = document.getElementById('ctMessage').value.trim();

      setError('ctName', '');
      setError('ctEmail', '');
      setError('ctMessage', '');

      if (name.length < 2) {
        setError('ctName', 'Please enter your name.');
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('ctEmail', 'Please enter a valid email address.');
        valid = false;
      }
      if (message.length < 10) {
        setError('ctMessage', 'Please write a short message (minimum 10 characters).');
        valid = false;
      }

      if (!valid) return;

      window.ShowroomApp.pushStoredItem(window.ShowroomApp.CONTACTS_KEY, {
        name,
        email,
        topic,
        message,
        createdAt: new Date().toISOString()
      });

      if (successBox) {
        successBox.innerHTML = `<strong>Demo Message Recorded!</strong><br>Thank you, <strong>${name}</strong>. Your demo enquiry regarding <em>${topic}</em> has been saved locally in your browser.`;
        successBox.classList.add('is-visible');
      }
      window.ShowroomApp.showToast('Demo contact enquiry submitted!');
      form.reset();
    });
  }

  /* ---------- FAQ PAGE ---------- */
  function initFaqPage() {
    const listEl = document.getElementById('faqPageList');
    if (!listEl) return;

    const searchEl = document.getElementById('faqSearch');
    const catBtns = document.querySelectorAll('[data-faq-cat]');
    let activeCat = 'All';

    function render() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const filtered = faqs().filter((item) => {
        if (activeCat !== 'All' && item.category !== activeCat) return false;
        if (q && !`${item.question} ${item.answer}`.toLowerCase().includes(q)) return false;
        return true;
      });
      if (filtered.length === 0) {
        listEl.innerHTML = `<div class="empty-state"><h3>No Matching Questions</h3><p>Try a different search keyword or select "All".</p></div>`;
        return;
      }
      window.ShowroomApp.renderFaqAccordion(listEl, filtered);
    }

    catBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = btn.getAttribute('data-faq-cat');
        catBtns.forEach((b) => {
          b.classList.remove('btn--primary');
          b.classList.add('btn--outline');
        });
        btn.classList.remove('btn--outline');
        btn.classList.add('btn--primary');
        render();
      });
    });

    if (searchEl) searchEl.addEventListener('input', render);
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.getAttribute('data-page');
    if (page === 'home') initHomePage();
    else if (page === 'catalog') initCatalogPage();
    else if (page === 'details') initDetailsPage();
    else if (page === 'compare') initComparePage();
    else if (page === 'test-ride') initTestRidePage();
    else if (page === 'contact') initContactPage();
    else if (page === 'faq') initFaqPage();
  });
})();
