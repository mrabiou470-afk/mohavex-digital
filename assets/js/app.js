(() => {
  const cfg = window.MOHAVEX_CONFIG;
  let state = window.MOHAVEX_STORE.loadState();

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatMoney(val) {
    return `${Number(val || 0).toLocaleString("fr-FR")} ${cfg.brand.currency}`;
  }

  function showToast(msg) {
    const toast = $("#toast");
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme || "dark");
    $("#themeToggle").textContent = state.theme === "dark" ? "Mode Clair" : "Mode Sombre";
  }

  function switchSection(sectionId) {
    $$(".section").forEach((sec) => sec.classList.remove("active"));
    const target = $(`#${sectionId}`);
    if (target) target.classList.add("active");

    $$(".nav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.section === sectionId);
    });
  }

  function renderKPIs() {
    const { current, next } = window.MOHAVEX_STORE.getCurrentLevel(state.member.points, cfg.levels);
    $("#kpiBalance").textContent = formatMoney(state.member.availableBalance);
    $("#kpiLevel").textContent = current.name;
    $("#kpiLevelSub").textContent = next
      ? `${state.member.points} / ${next.minPoints} pts vers ${next.name}`
      : `${state.member.points} pts (Niveau max atteint)`;
    $("#kpiSales").textContent = String(state.qualifiedSales);
    $("#kpiReferrals").textContent = String(state.referralClicks);

    $("#currentLevelTitle").textContent = `Niveau actuel : ${current.name} (${current.badge})`;
    $("#levelBonusText").textContent = `Taux bonus niveau sur ventes/services éligibles : +${Math.round(current.bonusRate * 100)}%`;

    const pct = next
      ? Math.min(100, Math.round((state.member.points / next.minPoints) * 100))
      : 100;
    $("#levelProgressBar").style.width = `${pct}%`;

    const refLink = `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(state.member.refCode)}`;
    $("#affiliateLinkInput").value = refLink;
  }

  function renderCourses() {
    const filter = $("#courseFilter").value;
    const container = $("#coursesList");
    const items = state.courses.filter((c) => filter === "ALL" || c.category === filter);

    container.innerHTML = items.map((c) => {
      const pct = Math.round((c.completed / c.lessons) * 100);
      const done = c.completed >= c.lessons;
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;margin-bottom:6px;">
            <span class="badge badge-info">${c.category}</span>
            <span class="muted">${formatMoney(c.price)}</span>
          </div>
          <h3>${c.title}</h3>
          <p class="muted">Leçons : ${c.completed} / ${c.lessons} (${pct}%)</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.advanceCourse('${c.id}')" ${done ? "disabled" : ""}>
              ${done ? "Certificat débloqué" : "Valider 1 chapitre (+20 pts)"}
            </button>
            <button class="btn btn-sm" onclick="window.MOHAVEX_APP.buyCourse('${c.id}')">
              Payer via Komi Pay
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderProducts() {
    const container = $("#productsList");
    container.innerHTML = state.products.map((p) => {
      const commission = Math.round(p.price * p.commissionRate);
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">
            <span class="badge badge-success">${p.type}</span>
            <span class="muted">Commission : ${formatMoney(commission)}</span>
          </div>
          <h3>${p.title}</h3>
          <p class="muted">Vendeur : ${p.vendor}</p>
          <p style="font-weight:800;margin:10px 0;">${formatMoney(p.price)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.buyProduct('${p.id}')">
              Acheter (Komi Pay)
            </button>
            <button class="btn btn-sm" onclick="window.MOHAVEX_APP.simulateSaleCommission('${p.id}')">
              Simuler vente affiliée
            </button>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderLevels() {
    const { current } = window.MOHAVEX_STORE.getCurrentLevel(state.member.points, cfg.levels);
    $("#levelsList").innerHTML = cfg.levels.map((lvl) => {
      const unlocked = state.member.points >= lvl.minPoints;
      const isCurrent = lvl.name === current.name;
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>${lvl.name}</strong>
            <span class="badge ${isCurrent ? "badge-info" : unlocked ? "badge-success" : "badge-warning"}">
              ${isCurrent ? "Actuel" : unlocked ? "Débloqué" : "À atteindre"}
            </span>
          </div>
          <p class="muted">Badge : ${lvl.badge}</p>
          <p class="muted">Seuil : ${lvl.minPoints} points (formation + contribution + ventes réelles)</p>
          <p style="margin-top:6px;font-weight:700;">Bonus : +${Math.round(lvl.bonusRate * 100)}%</p>
        </div>
      `;
    }).join("");
  }

  function renderTransactionsAndTransparency() {
    const txBody = $("#transactionsTableBody");
    txBody.innerHTML = state.transactions.length
      ? state.transactions.map((t) => `
          <tr>
            <td>${t.date}</td>
            <td>${t.label}</td>
            <td>${t.type}</td>
            <td><strong>${formatMoney(t.amount)}</strong></td>
            <td><span class="badge badge-success">${t.status}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="5" class="muted">Aucune opération enregistrée.</td></tr>`;

    const trBody = $("#transparencyTableBody");
    trBody.innerHTML = state.transactions.map((t) => `
      <tr>
        <td>${t.id}</td>
        <td>${t.date}</td>
        <td>${t.gateway || "Système"}</td>
        <td>${formatMoney(t.amount)}</td>
        <td><span class="badge badge-success">${t.status}</span></td>
      </tr>
    `).join("");

    $("#testimonialsList").innerHTML = state.testimonials
      .filter((item) => item.approved)
      .map((item) => `
        <div class="card">
          <p>"${item.quote}"</p>
          <p class="muted" style="margin-top:8px;"><strong>${item.author}</strong> — ${item.role}</p>
        </div>
      `).join("");
  }

  function renderCommunityAndAdmin() {
    $("#announcementsList").innerHTML = state.announcements.map((a) => `
      <div class="card">
        <span class="badge badge-info">${a.date}</span>
        <h3 style="margin-top:8px;">${a.title}</h3>
        <p class="muted">${a.content}</p>
      </div>
    `).join("");

    $("#adminStats").innerHTML = `
      <div class="card">
        <span class="muted">Mode Komi Pay</span>
        <div class="kpi-value">${cfg.komiPay.mode}</div>
        <span class="muted">Clé publique : ${cfg.komiPay.publicKey.slice(0, 14)}...</span>
      </div>
      <div class="card">
        <span class="muted">Demandes de retrait</span>
        <div class="kpi-value">${state.withdrawals.length}</div>
        <span class="muted">Validation manuelle / serveur</span>
      </div>
      <div class="card">
        <span class="muted">Annonces actives</span>
        <div class="kpi-value">${state.announcements.length}</div>
        <span class="muted">Espace Communauté</span>
      </div>
    `;

    $("#withdrawalsTableBody").innerHTML = state.withdrawals.length
      ? state.withdrawals.map((w) => `
          <tr>
            <td>${w.id}</td>
            <td>${w.date}</td>
            <td>${w.method}</td>
            <td>${formatMoney(w.amount)}</td>
            <td><span class="badge badge-warning">${w.status}</span></td>
          </tr>
        `).join("")
      : `<tr><td colspan="5" class="muted">Aucune demande de retrait.</td></tr>`;
  }

  function renderAll() {
    applyTheme();
    renderKPIs();
    renderCourses();
    renderProducts();
    renderLevels();
    renderTransactionsAndTransparency();
    renderCommunityAndAdmin();
    window.MOHAVEX_STORE.saveState(state);
  }

  window.MOHAVEX_APP = {
    async advanceCourse(courseId) {
      const c = state.courses.find((item) => item.id === courseId);
      if (!c || c.completed >= c.lessons) return;
      c.completed += 1;
      state.member.points += 20;
      showToast(`Chapitre validé (+20 pts) : ${c.title}`);
      renderAll();
    },

    async buyCourse(courseId) {
      const c = state.courses.find((item) => item.id === courseId);
      if (!c) return;
      const res = await window.KOMI_PAY.initiatePayment({
        amount: c.price,
        description: `Formation : ${c.title}`,
        customerEmail: state.member.email
      });
      if (!res.ok) return showToast(res.error);

      state.transactions.unshift({
        id: res.reference,
        date: new Date().toISOString().slice(0, 10),
        label: `Inscription formation — ${c.title}`,
        type: "Achat formation",
        amount: c.price,
        status: res.status,
        gateway: "Komi Pay"
      });
      state.member.points += 30;
      showToast(res.message || `Paiement initié (${res.reference})`);
      renderAll();
    },

    async buyProduct(productId) {
      const p = state.products.find((item) => item.id === productId);
      if (!p) return;
      const res = await window.KOMI_PAY.initiatePayment({
        amount: p.price,
        description: `Commande : ${p.title}`,
        customerEmail: state.member.email
      });
      if (!res.ok) return showToast(res.error);

      state.transactions.unshift({
        id: res.reference,
        date: new Date().toISOString().slice(0, 10),
        label: `Commande Marketplace — ${p.title}`,
        type: "Achat produit/service",
        amount: p.price,
        status: res.status,
        gateway: "Komi Pay"
      });
      state.member.points += 25;
      showToast(res.message || `Commande enregistrée (${res.reference})`);
      renderAll();
    },

    simulateSaleCommission(productId) {
      const p = state.products.find((item) => item.id === productId);
      if (!p) return;
      const { current } = window.MOHAVEX_STORE.getCurrentLevel(state.member.points, cfg.levels);
      const baseComm = Math.round(p.price * p.commissionRate);
      const bonus = Math.round(baseComm * current.bonusRate);
      const totalComm = baseComm + bonus;

      state.qualifiedSales += 1;
      state.member.availableBalance += totalComm;
      state.member.totalEarned += totalComm;
      state.member.points += 40;

      state.transactions.unshift({
        id: `COM-${Date.now().toString().slice(-5)}`,
        date: new Date().toISOString().slice(0, 10),
        label: `Commission vente éligible — ${p.title} (incl. bonus ${current.name})`,
        type: "Commission",
        amount: totalComm,
        status: "Confirmé",
        gateway: "Komi Pay"
      });

      showToast(`Commission attribuée : +${formatMoney(totalComm)}`);
      renderAll();
    }
  };

  function bindEvents() {
    $$(".nav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchSection(btn.dataset.section));
    });

    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      renderAll();
    });

    $("#resetDemoBtn").addEventListener("click", () => {
      state = window.MOHAVEX_STORE.resetState();
      showToast("Données locales réinitialisées.");
      renderAll();
    });

    $("#courseFilter").addEventListener("change", renderCourses);

    $("#copyRefBtn").addEventListener("click", () => {
      const input = $("#affiliateLinkInput");
      navigator.clipboard?.writeText(input.value).catch(() => {});
      state.referralClicks += 1;
      showToast("Lien d'affiliation copié !");
      renderAll();
    });

    $("#withdrawForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number($("#withdrawAmount").value);
      const method = $("#withdrawMethod").value;

      if (!amount || amount <= 0) return showToast("Entrez un montant valide.");
      if (amount > state.member.availableBalance) {
        return showToast("Solde disponible insuffisant.");
      }

      state.member.availableBalance -= amount;
      state.withdrawals.unshift({
        id: `WDR-${Date.now().toString().slice(-5)}`,
        date: new Date().toISOString().slice(0, 10),
        method,
        amount,
        status: "En traitement"
      });
      $("#withdrawAmount").value = "";
      showToast("Demande de retrait soumise pour vérification.");
      renderAll();
    });

    $("#announcementForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const title = $("#annTitle").value.trim();
      const content = $("#annContent").value.trim();
      if (!title || !content) return showToast("Remplissez le titre et le message.");

      state.announcements.unshift({
        id: `A-${Date.now().toString().slice(-4)}`,
        title,
        date: new Date().toISOString().slice(0, 10),
        content
      });
      $("#annTitle").value = "";
      $("#annContent").value = "";
      showToast("Annonce publiée dans la communauté.");
      renderAll();
    });

    const waText = encodeURIComponent(`Bonjour ${cfg.brand.name}, j'ai besoin d'assistance concernant mon compte (${state.member.id}).`);
    $("#whatsappSupportLink").href = `https://wa.me/${cfg.brand.whatsappNumber}?text=${waText}`;

    const params = new URLSearchParams(window.location.search);
    if (params.get("ref")) {
      state.referralClicks += 1;
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
  });
})();
  
