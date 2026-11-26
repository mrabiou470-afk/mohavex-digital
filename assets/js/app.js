(() => {
  const cfg = window.MOHAVEX_CONFIG || {
    brand: { name: "MOHAVEX.DIGITAL", founder: "Mohamed", currency: "FCFA", whatsappNumber: "77718273" },
    komiPay: { mode: "sandbox_ready" },
    levels: [
      { name: "Starter", minPoints: 0, bonusRate: 0.10, badge: "Débutant Actif" },
      { name: "Bronze", minPoints: 100, bonusRate: 0.12, badge: "Contributeur" },
      { name: "Silver", minPoints: 300, bonusRate: 0.15, badge: "Créateur Confirmé" },
      { name: "Gold", minPoints: 700, bonusRate: 0.18, badge: "Partenaire Pro" },
      { name: "Diamond", minPoints: 1500, bonusRate: 0.22, badge: "Ambassadeur Élite" }
    ]
  };

  const defaultState = {
    theme: "light",
    member: {
      id: "MHX-1001",
      name: "Mohamed",
      email: "mohamed@mohavex.digital",
      refCode: "MHX-REF-1001",
      points: 120,
      availableBalance: 25000,
      totalEarned: 25000
    },
    auth: {
      seenOnboarding: false,
      loggedIn: false,
      profileCompleted: false,
      phone: "+227 77 71 82 73",
      country: "Niger",
      activePack: null
    },
    courses: [
      { id: "c1", title: "Marketing Digital & Acquisition", category: "Marketing Digital", lessons: 6, completed: 4, price: 15000, commissionRate: 0.20 },
      { id: "c2", title: "Intelligence Artificielle Pratique", category: "IA", lessons: 5, completed: 2, price: 20000, commissionRate: 0.20 },
      { id: "c3", title: "Création Web & Déploiement", category: "Création Web", lessons: 8, completed: 1, price: 25000, commissionRate: 0.25 },
      { id: "c4", title: "Entrepreneuriat & Vente Digitale", category: "Entrepreneuriat", lessons: 6, completed: 0, price: 18000, commissionRate: 0.20 }
    ],
    products: [
      { id: "p1", title: "Pack Templates Business", type: "Produit numérique", vendor: "Studio MOHAVEX", price: 10000, commissionRate: 0.20 },
      { id: "p2", title: "Audit Page & Tunnel", type: "Service digital", vendor: "Équipe MOHAVEX", price: 30000, commissionRate: 0.25 },
      { id: "p3", title: "Guide Lancement Digital", type: "Formation courte", vendor: "MOHAVEX Academy", price: 12000, commissionRate: 0.20 }
    ],
    transactions: [
      { id: "TXN-801", date: "2026-11-26", label: "Solde initial vérifié", amount: 25000, status: "Confirmé" }
    ],
    withdrawals: [],
    announcements: [
      { id: "a1", title: "Bienvenue sur MOHAVEX.DIGITAL", date: "2026-11-26", content: "Plateforme déployée sur GitHub + Cloudflare avec Komi Pay prêt." }
    ],
    testimonials: [
      { id: "t1", author: "Aïcha K.", role: "Entrepreneure", quote: "Interface claire sur téléphone et parcours simple." }
    ],
    referralClicks: 14,
    qualifiedSales: 1
  };

  function loadSafeState() {
    try {
      const raw = localStorage.getItem("mohavex_digital_v2");
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return {
        ...JSON.parse(JSON.stringify(defaultState)),
        ...parsed,
        member: { ...defaultState.member, ...(parsed.member || {}) },
        auth: { ...defaultState.auth, ...(parsed.auth || {}) }
      };
    } catch {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  let state = loadSafeState();

  const PACKS = [
    {
      id: "pack_classique",
      name: "Pack Classique",
      badge: "Démarrage",
      price: 2150,
      highlight: "Accès à vie aux outils essentiels et commissions sur ventes digitales.",
      features: ["Vente de produits digitaux sur MOHAVEX Shop", "Accès à la communauté", "5 formations pratiques incluses"],
      tags: ["Marketing digital", "E-Commerce", "IA Pratique", "Création Web"],
      btnText: "Choisir le Classique • 2 150 FCFA"
    },
    {
      id: "pack_cible",
      name: "Pack Ciblé",
      badge: "Le plus rentable",
      featured: true,
      price: 5300,
      highlight: "Commissions boostées et accès complet aux 6 formations avancées.",
      features: ["Tout le Pack Classique à vie", "Bonus supérieur sur chaque vente éligible", "6 formations complètes incluses"],
      tags: ["Marketing digital", "IA Creator", "Création Web", "Automatisation"],
      btnText: "Choisir le Ciblé • 5 300 FCFA"
    },
    {
      id: "pack_winner",
      name: "Pack Winner",
      badge: "Le plus complet",
      price: 15900,
      highlight: "Accompagnement complet, Espace Pro inclus et mise en avant prioritaire.",
      features: ["Tout le Pack Ciblé à vie", "Espace Pro offert pendant 1 an", "Mise en avant prioritaire et groupe VIP"],
      tags: ["Espace Pro", "VIP", "IA Creator", "Business"],
      btnText: "Choisir le Winner • 15 900 FCFA"
    }
  ];

  const MEMBER_OPTIONS = [
    { id: "opt_pro", title: "Espace Pro", price: 2000, period: "par mois", desc: "Recevez les demandes de clients dans la rubrique Espace Pro." },
    { id: "opt_boost", title: "Mise en avant", price: 3000, period: "par mois", desc: "Votre profil « En vedette » en tête de liste." }
  ];

  const SLIDES = [
    { icon: "🚀", title: "Bienvenue sur MOHAVEX", text: "L'espace pour développer votre réseau, acquérir des compétences pratiques et générer des revenus." },
    { icon: "🎓", title: "Formations 100% pratiques", text: "Des parcours concrets en marketing digital, IA et création web directement applicables." },
    { icon: "📈", title: "Opportunités lucratives", text: "Des produits digitaux et commissions transparentes basées sur de vraies ventes." },
    { icon: "🤝", title: "Rejoins la communauté", text: "Un accompagnement clair avec support WhatsApp dédié." }
  ];

  let slideIndex = 0;
  let isRegisterMode = false;

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  function save() {
    try { localStorage.setItem("mohavex_digital_v2", JSON.stringify(state)); } catch {}
  }

  function formatMoney(v) {
    return `${Number(v || 0).toLocaleString("fr-FR")} ${cfg.brand.currency}`;
  }

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function getLevel(pts) {
    let cur = cfg.levels[0];
    for (const l of cfg.levels) {
      if (pts >= l.minPoints) cur = l;
    }
    const idx = cfg.levels.findIndex((x) => x.name === cur.name);
    return { current: cur, next: cfg.levels[idx + 1] || null };
  }

  function renderOnboarding() {
    const s = SLIDES[slideIndex] || SLIDES[0];
    if ($("#onboardingSlides")) {
      $("#onboardingSlides").innerHTML = `
        <div class="onboarding-slide">
          <div class="slide-illustration">${s.icon}</div>
          <h2 style="margin-bottom:8px;">${s.title}</h2>
          <p class="muted">${s.text}</p>
        </div>
      `;
    }
    if ($("#onboardingDots")) {
      $("#onboardingDots").innerHTML = SLIDES.map((_, i) =>
        `<span class="dot ${i === slideIndex ? "active" : ""}"></span>`
      ).join("");
    }
    const isLast = slideIndex >= SLIDES.length - 1;
    $("#onboardingControls")?.classList.toggle("hidden", isLast);
    $("#onboardingFinalBtns")?.classList.toggle("hidden", !isLast);
  }

  function updateScreens() {
    $("#onboardingView")?.classList.add("hidden");
    $("#authView")?.classList.add("hidden");
    $("#profileSetupView")?.classList.add("hidden");
    $("#appShell")?.classList.add("hidden");

    if (!state.auth.seenOnboarding) {
      $("#onboardingView")?.classList.remove("hidden");
      renderOnboarding();
      return;
    }
    if (!state.auth.loggedIn) {
      $("#authView")?.classList.remove("hidden");
      return;
    }
    if (!state.auth.profileCompleted) {
      $("#profileSetupView")?.classList.remove("hidden");
      return;
    }
    $("#appShell")?.classList.remove("hidden");
    renderApp();
  }

  function goSection(id) {
    $$(".section").forEach((sec) => sec.classList.remove("active"));
    $(`#${id}`)?.classList.add("active");
    $$(".drawer-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.section === id));
    $("#sideDrawer")?.classList.remove("open");
    $("#drawerBackdrop")?.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderApp() {
    document.documentElement.setAttribute("data-theme", state.theme || "light");
    const { current, next } = getLevel(state.member.points);

    if ($("#welcomeUserName")) $("#welcomeUserName").textContent = state.member.name;
    if ($("#activePackBadge")) $("#activePackBadge").textContent = state.auth.activePack || "Aucun (Découverte)";
    if ($("#headerLevelBadge")) $("#headerLevelBadge").textContent = current.name;
    if ($("#kpiBalance")) $("#kpiBalance").textContent = formatMoney(state.member.availableBalance);
    if ($("#kpiSales")) $("#kpiSales").textContent = String(state.qualifiedSales);
    if ($("#kpiReferrals")) $("#kpiReferrals").textContent = String(state.referralClicks);

    if ($("#currentLevelTitle")) $("#currentLevelTitle").textContent = `Niveau actuel : ${current.name} (${current.badge})`;
    if ($("#levelBonusText")) $("#levelBonusText").textContent = `Bonus sur ventes/services éligibles : +${Math.round(current.bonusRate * 100)}%`;
    const pct = next ? Math.min(100, Math.round((state.member.points / next.minPoints) * 100)) : 100;
    if ($("#levelProgressBar")) $("#levelProgressBar").style.width = `${pct}%`;

    if ($("#profName")) $("#profName").textContent = state.member.name;
    if ($("#profEmail")) $("#profEmail").textContent = state.member.email;
    if ($("#profPhone")) $("#profPhone").textContent = state.auth.phone || "-";
    if ($("#profCountry")) $("#profCountry").textContent = state.auth.country || "Niger";
    if ($("#affiliateLinkInput")) {
      $("#affiliateLinkInput").value = `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(state.member.refCode)}`;
    }

    if ($("#packsList")) {
      $("#packsList").innerHTML = PACKS.map((p) => `
        <div class="pack-card ${p.featured ? "featured" : ""}">
          <div class="pack-header">
            <div><h3>${p.name}</h3><span class="badge">${p.badge}</span></div>
            <div class="pack-price">${p.price.toLocaleString("fr-FR")}<small>FCFA • à vie</small></div>
          </div>
          <div class="pack-highlight">${p.highlight}</div>
          <ul class="check-list">${p.features.map((f) => `<li>${f}</li>`).join("")}</ul>
          <div class="tag-row">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
          <button type="button" class="btn ${p.featured ? "btn-primary" : ""} btn-block" onclick="window.MOHAVEX_APP.buyPack('${p.id}')">
            ${state.auth.activePack === p.name ? "Pack Actif ✓" : p.btnText}
          </button>
        </div>
      `).join("");
    }

    if ($("#memberOptionsList")) {
      $("#memberOptionsList").innerHTML = MEMBER_OPTIONS.map((o) => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3>${o.title}</h3>
            <div class="pack-price" style="font-size:1.1rem;">${o.price.toLocaleString("fr-FR")} FCFA<small>${o.period}</small></div>
          </div>
          <p class="muted" style="margin-bottom:12px;">${o.desc}</p>
          <button type="button" class="btn btn-block" onclick="window.MOHAVEX_APP.buyOption('${o.id}')">Activer • ${o.price.toLocaleString("fr-FR")} FCFA</button>
        </div>
      `).join("");
    }

    const filter = $("#courseFilter")?.value || "ALL";
    if ($("#coursesList")) {
      $("#coursesList").innerHTML = state.courses
        .filter((c) => filter === "ALL" || c.category === filter)
        .map((c) => {
          const cpct = Math.round((c.completed / c.lessons) * 100);
          return `
            <div class="card">
              <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
                <span class="badge">${c.category}</span><strong>${formatMoney(c.price)}</strong>
              </div>
              <h3>${c.title}</h3>
              <p class="muted">${c.completed}/${c.lessons} leçons (${cpct}%)</p>
              <div class="progress-bar"><div class="progress-fill" style="width:${cpct}%"></div></div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
                <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.advanceCourse('${c.id}')">+1 Chapitre (+20 pts)</button>
                <button class="btn btn-sm" onclick="window.MOHAVEX_APP.buyCourse('${c.id}')">Payer</button>
              </div>
            </div>
          `;
        }).join("");
    }

    if ($("#productsList")) {
      $("#productsList").innerHTML = state.products.map((pr) => `
        <div class="card">
          <span class="badge">${pr.type}</span>
          <h3 style="margin-top:8px;">${pr.title}</h3>
          <p class="muted">${pr.vendor}</p>
          <p style="font-weight:900;margin:8px 0;">${formatMoney(pr.price)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.buyProduct('${pr.id}')">Acheter</button>
            <button class="btn btn-sm" onclick="window.MOHAVEX_APP.simulateSale('${pr.id}')">Simuler commission</button>
          </div>
        </div>
      `).join("");
    }

    if ($("#levelsList")) {
      $("#levelsList").innerHTML = cfg.levels.map((l) => `
        <div class="card">
          <div style="display:flex;justify-content:space-between;"><strong>${l.name}</strong><span class="badge">+${Math.round(l.bonusRate * 100)}%</span></div>
          <p class="muted" style="margin-top:6px;">${l.badge} • ${l.minPoints} pts</p>
        </div>
      `).join("");
    }

    if ($("#transactionsTableBody")) {
      $("#transactionsTableBody").innerHTML = state.transactions.map((t) =>
        `<tr><td>${t.date}</td><td>${t.label}</td><td><strong>${formatMoney(t.amount)}</strong></td><td><span class="badge">${t.status}</span></td></tr>`
      ).join("");
    }

    if ($("#announcementsList")) {
      $("#announcementsList").innerHTML = state.announcements.map((a) =>
        `<div class="card"><span class="badge">${a.date}</span><h3 style="margin-top:6px;">${a.title}</h3><p class="muted">${a.content}</p></div>`
      ).join("");
    }

    if ($("#testimonialsList")) {
      $("#testimonialsList").innerHTML = state.testimonials.map((t) =>
        `<div class="card"><p>"${t.quote}"</p><p class="muted" style="margin-top:6px;"><strong>${t.author}</strong> — ${t.role}</p></div>`
      ).join("");
    }

    if ($("#adminStats")) {
      $("#adminStats").innerHTML = `
        <div class="card"><span class="muted">Komi Pay</span><div class="kpi-value">${cfg.komiPay.mode}</div></div>
        <div class="card"><span class="muted">Retraits</span><div class="kpi-value">${state.withdrawals.length}</div></div>
      `;
    }

    if ($("#withdrawalsTableBody")) {
      $("#withdrawalsTableBody").innerHTML = state.withdrawals.length
        ? state.withdrawals.map((w) => `<tr><td>${w.id}</td><td>${w.date}</td><td>${w.method}</td><td>${formatMoney(w.amount)}</td><td>${w.status}</td></tr>`).join("")
        : `<tr><td colspan="5" class="muted">Aucune demande.</td></tr>`;
    }

    if ($("#whatsappSupportLink")) {
      $("#whatsappSupportLink").href = `https://wa.me/${cfg.brand.whatsappNumber}?text=${encodeURIComponent("Bonjour MOHAVEX.DIGITAL, besoin d'aide.")}`;
    }

    save();
  }

  window.MOHAVEX_APP = {
    go: goSection,
    async buyPack(id) {
      const pack = PACKS.find((p) => p.id === id);
      if (!pack) return;
      const res = window.KOMI_PAY?.initiatePayment
        ? await window.KOMI_PAY.initiatePayment({ amount: pack.price, description: pack.name, customerEmail: state.member.email })
        : { ok: true, reference: `KPX-${Date.now()}`, status: "Confirmé" };
      if (!res.ok) return showToast(res.error);
      state.auth.activePack = pack.name;
      state.member.points += 50;
      state.transactions.unshift({ id: res.reference, date: new Date().toISOString().slice(0, 10), label: `Pack : ${pack.name}`, amount: pack.price, status: res.status || "Confirmé" });
      showToast(`${pack.name} activé !`);
      renderApp();
    },
    async buyOption(id) {
      const opt = MEMBER_OPTIONS.find((o) => o.id === id);
      if (!opt) return;
      state.transactions.unshift({ id: `OPT-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), label: `Option : ${opt.title}`, amount: opt.price, status: "Confirmé" });
      showToast(`Option ${opt.title} activée !`);
      renderApp();
    },
    advanceCourse(id) {
      const c = state.courses.find((x) => x.id === id);
      if (!c || c.completed >= c.lessons) return;
      c.completed += 1;
      state.member.points += 20;
      showToast("+20 points !");
      renderApp();
    },
    buyCourse(id) {
      const c = state.courses.find((x) => x.id === id);
      if (!c) return;
      state.transactions.unshift({ id: `CRS-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), label: c.title, amount: c.price, status: "Confirmé" });
      showToast("Formation ajoutée !");
      renderApp();
    },
    buyProduct(id) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      state.transactions.unshift({ id: `PRD-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), label: p.title, amount: p.price, status: "Confirmé" });
      showToast("Commande enregistrée !");
      renderApp();
    },
    simulateSale(id) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      const gain = Math.round(p.price * p.commissionRate);
      state.qualifiedSales += 1;
      state.member.availableBalance += gain;
      state.member.points += 30;
      state.transactions.unshift({ id: `COM-${Date.now().toString().slice(-4)}`, date: new Date().toISOString().slice(0, 10), label: `Commission : ${p.title}`, amount: gain, status: "Confirmé" });
      showToast(`+${formatMoney(gain)} commission !`);
      renderApp();
    }
  };

  function init() {
    $("#nextOnboardingBtn")?.addEventListener("click", () => {
      if (slideIndex < SLIDES.length - 1) {
        slideIndex += 1;
        renderOnboarding();
      }
    });

    $("#skipOnboardingBtn")?.addEventListener("click", () => {
      state.auth.seenOnboarding = true;
      save();
      updateScreens();
    });

    $("#goLoginBtn")?.addEventListener("click", () => {
      isRegisterMode = false;
      state.auth.seenOnboarding = true;
      save();
      updateScreens();
    });

    $("#goRegisterBtn")?.addEventListener("click", () => {
      isRegisterMode = true;
      if ($("#authTitle")) $("#authTitle").textContent = "Créer un compte";
      if ($("#authSubmitBtn")) $("#authSubmitBtn").textContent = "S'inscrire";
      state.auth.seenOnboarding = true;
      save();
      updateScreens();
    });

    $("#toggleAuthModeBtn")?.addEventListener("click", () => {
      isRegisterMode = !isRegisterMode;
      if ($("#authTitle")) $("#authTitle").textContent = isRegisterMode ? "Créer un compte" : "Connexion";
      if ($("#authSubmitBtn")) $("#authSubmitBtn").textContent = isRegisterMode ? "S'inscrire" : "Se connecter";
    });

    $("#authForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      state.member.email = $("#authEmail").value.trim();
      state.auth.loggedIn = true;
      if (!isRegisterMode) state.auth.profileCompleted = true;
      save();
      updateScreens();
    });

    $("#quickDemoBtn")?.addEventListener("click", () => {
      state.auth.seenOnboarding = true;
      state.auth.loggedIn = true;
      state.auth.profileCompleted = true;
      save();
      updateScreens();
    });

    $("#profileSetupForm")?.addEventListener("submit", (e) => {
      e.pre
