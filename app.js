(function () {
  const data = window.MODERN_MERLIN_DATA;
  if (!data) return;

  // 1. Auto-swap in custom logo & Book One cover if present in assets/
  function tryLoadImage(src, onSuccess) {
    if (!src) return;
    const img = new Image();
    img.onload = () => onSuccess(src);
    img.src = src;
  }

  tryLoadImage(data.brand.customLogoPath, (src) => {
    const navEmblem = document.getElementById("nav-emblem");
    if (navEmblem) {
      navEmblem.innerHTML = `<img src="${src}" alt="Modern Merlin Crest" />`;
    }
  });

  tryLoadImage(data.brand.customBookCoverPath, (src) => {
    const bookFront = document.getElementById("book-front");
    if (bookFront) {
      bookFront.innerHTML = `<img class="real-cover" src="${src}" alt="Modern Merlin Academy: Book One Cover" />`;
    }
  });

  // 2. Mobile Nav Toggle
  const navToggle = document.getElementById("nav-toggle");
  const siteNav = document.getElementById("site-nav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Chapter One Excerpt Expand / Collapse
  const toggleExcerptBtn = document.getElementById("toggle-excerpt-btn");
  const excerptMore = document.getElementById("excerpt-more");
  if (toggleExcerptBtn && excerptMore) {
    toggleExcerptBtn.addEventListener("click", () => {
      const isHidden = excerptMore.hasAttribute("hidden");
      if (isHidden) {
        excerptMore.removeAttribute("hidden");
        toggleExcerptBtn.textContent = "Show Less";
      } else {
        excerptMore.setAttribute("hidden", "");
        toggleExcerptBtn.textContent = "Keep Reading";
      }
    });
  }

  // 4. Interactive D20 Roller (Quest 001 Roll for Destiny)
  const d20Btn = document.getElementById("d20-btn");
  const d20Number = document.getElementById("d20-number");
  const d20Title = document.getElementById("d20-title");
  const d20Text = document.getElementById("d20-text");

  if (d20Btn && d20Number && d20Title && d20Text) {
    d20Btn.addEventListener("click", () => {
      d20Btn.classList.remove("rolling");
      void d20Btn.offsetWidth;
      d20Btn.classList.add("rolling");

      let ticks = 0;
      const ticker = setInterval(() => {
        d20Number.textContent = String(Math.floor(Math.random() * 20) + 1);
        ticks++;
        if (ticks >= 9) {
          clearInterval(ticker);
          const roll = Math.floor(Math.random() * 20) + 1;
          d20Number.textContent = String(roll);
          const outcome = data.d20Table.find((r) => roll >= r.min && roll <= r.max);
          if (outcome) {
            d20Title.textContent = `Rolled ${roll} — ${outcome.title}`;
            d20Text.textContent = outcome.text;
          }
        }
      }, 55);
    });
  }

  // 5. Render Academy Dispatches (News)
  const newsGrid = document.getElementById("news-grid");
  if (newsGrid && Array.isArray(data.dispatches)) {
    newsGrid.innerHTML = data.dispatches
      .map((post) => {
        const isExternal = /^https?:\/\//i.test(post.ctaUrl || "");
        const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
          <article class="news-card">
            <div class="news-meta">
              <span>${post.date}</span>
              <span class="news-tag">${post.tag}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.summary}</p>
            <a class="news-link" href="${post.ctaUrl}"${attrs}>
              ${post.ctaLabel} &rarr;
            </a>
          </article>
        `;
      })
      .join("");
  }

  // 6. Render Equipment Shop + Category Filter + Modal
  const merchGrid = document.getElementById("merch-grid");
  const modal = document.getElementById("drop-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalDesc = document.getElementById("modal-desc");
  const modalMailto = document.getElementById("modal-mailto");
  const modalClose = document.getElementById("modal-close");

  function openDropModal(item) {
    if (!modal) return;
    modalTitle.textContent = item.name;
    modalDesc.textContent = `${item.status}. Send a quick note to the Council and we’ll message you the moment ${item.name} is ready to ship!`;
    const subj = encodeURIComponent(`Notify Me: ${item.name}`);
    const body = encodeURIComponent(
      `Hi Michael,\n\nPlease let me know as soon as the ${item.name} drops!\n\nThanks!`
    );
    modalMailto.href = `mailto:${data.brand.email}?subject=${subj}&body=${body}`;
    modal.removeAttribute("hidden");
  }

  if (modalClose && modal) {
    modalClose.addEventListener("click", () => modal.setAttribute("hidden", ""));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) modal.setAttribute("hidden", "");
    });
  }

  function renderMerch(filter) {
    if (!merchGrid) return;
    const items =
      filter === "all"
        ? data.merch
        : data.merch.filter((item) => item.category === filter);

    merchGrid.innerHTML = items
      .map((item) => {
        const bgGrad =
          item.swatch && item.swatch.length >= 2
            ? `linear-gradient(135deg, ${item.swatch[0]} 0%, #161922 65%, ${item.swatch[1]}33 100%)`
            : "linear-gradient(135deg, #203657 0%, #161922 100%)";

        const dots = (item.swatch || [])
          .map((hex) => `<span class="swatch-dot" style="background:${hex}"></span>`)
          .join("");

        const statsHtml = (item.stats || [])
          .map((st) => `<span class="stat-chip">${st}</span>`)
          .join("");

        const ctaHtml = item.buyUrl
          ? `<a href="${item.buyUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm">Equip Now</a>`
          : `<button type="button" class="btn btn-outline btn-sm" data-notify-id="${item.id}">Notify Me</button>`;

        const previewInner = item.fallbackLogo
          ? `<img class="hat-crest-preview" src="${item.fallbackLogo}" alt="Modern Merlin Crest" />
             <div class="swatch-dots">${dots}</div>`
          : `<div class="gear-sigil">${item.category === "Stickers" ? "✦ STICKER ✦" : "✦ HEADGEAR ✦"}</div>
             <div class="swatch-dots">${dots}</div>`;

        return `
          <article class="merch-card" data-category="${item.category}">
            <div class="merch-visual" style="background:${bgGrad}" id="merch-vis-${item.id}">
              <div class="merch-badge-row">
                <span class="rarity-pill ${item.rarityClass}">${item.rarity}</span>
                <span class="status-pill">${item.status}</span>
              </div>
              <div class="merch-placeholder">
                ${previewInner}
              </div>
            </div>
            <div class="merch-body">
              <h3>${item.name}</h3>
              <div class="stat-chips">${statsHtml}</div>
              <p>${item.description}</p>
              <div class="merch-footer">
                <span class="merch-price">${item.price}</span>
                ${ctaHtml}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Auto-swap in real product photos or transparent die-cut sticker PNGs
    items.forEach((item) => {
      tryLoadImage(item.image, (src) => {
        const vis = document.getElementById(`merch-vis-${item.id}`);
        if (vis) {
          const placeholder = vis.querySelector(".merch-placeholder");
          if (placeholder) placeholder.remove();
          const imgEl = document.createElement("img");
          imgEl.src = src;
          imgEl.alt = item.name;
          if (item.displayMode === "sticker") {
            imgEl.className = "sticker-art";
          } else if (item.displayMode === "sticker-wand") {
            imgEl.className = "sticker-art sticker-wand";
          }
          vis.prepend(imgEl);
        }
      });
    });

    merchGrid.querySelectorAll("[data-notify-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const found = data.merch.find((m) => m.id === btn.dataset.notifyId);
        if (found) openDropModal(found);
      });
    });
  }

  renderMerch("all");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMerch(btn.dataset.filter);
    });
  });

  // 7. Council Email Notify Form
  const notifyForm = document.getElementById("notify-form");
  const notifyEmail = document.getElementById("notify-email");
  const notifyHint = document.getElementById("notify-hint");
  if (notifyForm && notifyEmail) {
    notifyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const addr = notifyEmail.value.trim();
      if (!addr) return;
      const subj = encodeURIComponent("Modern Merlin Academy — Drop & Book Two List");
      const body = encodeURIComponent(
        `Hi Michael,\n\nPlease add ${addr} to the Modern Merlin Academy update list for Book Two, the Adventure Journal, and merch drops!\n`
      );
      window.location.href = `mailto:${data.brand.email}?subject=${subj}&body=${body}`;
      if (notifyHint) {
        notifyHint.textContent = "Opening your email app—thank you for joining the Academy!";
      }
      notifyEmail.value = "";
    });
  }
})();
