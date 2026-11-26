(() => {
  const cfg = window.MOHAVEX_CONFIG;
  let state = window.MOHAVEX_STORE.loadState();

  state.auth = state.auth || {
    seenOnboarding: false,
    loggedIn: false,
    profileCompleted: false,
    phone: "+227 77 71 82 73",
    country: "Niger",
    activePack: null
  };

  const PACKS = [
    {
      id: "pack_classique",
      name: "Pack Classique",
      badge: "Démarrage",
      price: 2150,
      highlight: "Accès à vie aux outils essentiels et commissions sur ventes digitales.",
      features: [
        "Vente de produits digitaux sur MOHAVEX Shop",
        "Accès à la communauté et aux ressources membres",
        "5 formations pratiques incluses",
        "Lien d'affiliation personnel avec suivi"
      ],
      tags: ["Marketing digital", "E-Commerce", "IA Pratique", "Création Web", "Entrepreneuriat"],
      btnText: "Choisir le Classique • 2 150 FCFA"
    },
    {
      id: "pack_cible",
      name: "Pack Ciblé",
      badge: "Le plus rentable",
      featured: true,
      price: 5300,
      highlight: "Commissions boostées et accès complet aux 6 formations avancées.",
      features: [
        "Tout le Pack Classique inclus à vie",
        "Bonus de commission supérieur sur chaque vente éligible",
        "6 formations complètes incluses",
        "Outils d'acquisition et suivi avancé"
      ],
      tags: ["Marketing digital", "IA Creator", "Création Web", "Achat & Sourcing", "Bots & Automatisation", "Vente"],
      btnText: "Choisir le Ciblé • 5 300 FCFA"
    },
    {
      id: "pack_winner",
      name: "Pack Winner",
      badge: "Le plus complet",
      price: 15900,
      highlight: "Accompagnement complet, Espace Pro inclus et mise en avant prioritaire.",
      features: [
        "Tout le Pack Ciblé à vie avec les 6 formations",
        "Espace Pro offert pendant 1 an (demandes clients)",
        "Mise en avant prioritaire sur MOHAVEX Network",
        "Accès au groupe VIP et pages de vente prêtes à l'emploi"
      ],
      tags: ["Espace Pro", "VIP", "IA Creator", "Marketing digital", "Automatisation", "Business"],
      btnText: "Choisir le Winner • 15 900 FCFA"
    }
  ];

  const MEMBER_OPTIONS = [
    {
      id: "opt_pro",
      title: "Espace Pro",
      price: 2000,
      period: "par mois",
      desc: "Recevez les demandes de clients près de chez vous dans la rubrique Espace Pro."
    },
    {
      id: "opt_boost",
      title: "Mise en avant",
      price: 3000,
      period: "par mois",
      desc: "Votre profil « En vedette » en tête de liste pour maximiser votre visibilité."
    }
  ];

  const ONBOARDING_SLIDES = [
    {
      icon: "🚀",
      title: "Bienvenue sur MOHAVEX",
      text: "L'espace ultime pour développer votre réseau professionnel, acquérir des compétences pratiques et générer des revenus."
    },
    {
      icon: "🎓",
      title: "Formations 100% pratiques",
      text: "Des parcours concrets en marketing digital, IA et création web directement applicables sur le terrain."
    },
    {
      icon: "📈",
      title: "Opportunités lucratives",
      text: "Des solutions concrètes, produits digitaux et commissions transparentes basées sur de vraies ventes."
    },
    {
      icon: "🤝",
      title: "Rejoins la communauté",
      text: "Bénéficie d'un accompagnement personnalisé au sein d'un réseau d'entrepreneurs ambitieux."
    }
  ];

  let slideIndex = 0;
  let isRegisterMode = false;

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatMoney(val) {
    return `${Number(val || 0).toLocaleString("fr-FR")} ${cfg.brand.currency}`;
  }

  function showToast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme || "light");
  }

  function updateScreens() {
    $("#onboardingView").classList.add("hidden");
    $("#authView").classList.add("hidden");
    $("#profileSetupView").classList.add("hidden");
    $("#appShell").classList.add("hidden");

    if (!state.auth.seenOnboarding) {
      $("#onboardingView").classList.remove("hidden");
      renderOnboarding();
      return;
    }
    if (!state.auth.loggedIn) {
      $("#authView").classList.remove("hidden");
      return;
    }
    if (!state.auth.profileCompleted) {
      $("#profileSetupView").classList.remove("hidden");
      return;
    }

    $("#appShell").classList.remove("hidden");
    renderApp();
  }

  function renderOnboarding() {
    const s = ONBOARDING_SLIDES[slideIndex];
    $("#onboardingSlides").innerHTML = `
      <div class="onboarding-slide">
        <div class="slide-illustration">${s.icon}</div>
        <h2 style="margin-bottom:8px;">${s.title}</h2>
        <p class="muted">${s.text}</p>
      </div>
    `;
    $("#onboardingDots").innerHTML = ONBOARDING_SLIDES.map((_, i) =>
      `<span class="dot ${i === slideIndex ? "active" : ""}"></span>`
    ).join("");

    const isLast = slideIndex === ONBOARDING_SLIDES.length - 1;
    $("#onboardingControls").classList.toggle("hidden", isLast);
    $("#onboardingFinalBtns").classList.toggle("hidden", !isLast);
  }

  function openDrawer() {
    $("#sideDrawer").classList.add("open");
    $("#drawerBackdrop").classList.add("open");
  }

  function closeDrawer() {
    $("#sideDrawer").classList.remove("open");
    $("#drawerBackdrop").classList.remove("open");
  }

  function goSection(sectionId) {
    $$(".section").forEach((s) => s.classList.remove("active"));
    const target = $(`#${sectionId}`);
    if (target) target.classList.add("active");

    $$(".drawer-item").forEach((b) => {
      b.classList.toggle("active", b.dataset.section === sectionId);
    });
    closeDrawer();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderApp() {
    applyTheme();
    const { current, next } = window.MOHAVEX_STORE.getCurrentLevel(state.member.points, cfg.levels);

    $("#welcomeUserName").textContent = state.member.name;
    $("#activePackBadge").textContent = state.auth.activePack || "Aucun (Découverte)";
    $("#headerLevelBadge").textContent = current.name;

    $("#kpiBalance").textContent = formatMoney(state.member.availableBalance);
    $("#kpiSales").textContent = String(state.qualifiedSales);
    $("#kpiReferrals").textContent = String(state.referralClicks);

    $("#currentLevelTitle").textContent = `Niveau actuel : ${current.name} (${current.badge})`;
    $("#levelBonusText").textContent = `Bonus sur ventes/services éligibles : +${Math.round(current.bonusRate * 100)}%`;
    const pct = next ? Math.min(100, Math.round((state.member.points / next.minPoints) * 100)) : 100;
    $("#levelProgressBar").style.width = `${pct}%`;

    $("#profName").textContent = state.member.name;
    $("#profEmail").textContent = state.member.email;
    $("#profPhone").textContent = state.auth.phone || "-";
    $("#profCountry").textContent = state.auth.country || "Niger";

    $("#affiliateLinkInput").value = `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(state.member.refCode)}`;

    // Packs
    $("#packsList").innerHTML = PACKS.map((p) => `
      <div class="pack-card ${p.featured ? "featured" : ""}">
        <div class="pack-header">
          <div>
            <h3 style="font-size:1.15rem;">${p.name}</h3>
            <span class="badge">${p.badge}</span>
          </div>
          <div class="pack-price">${p.price.toLocaleString("fr-FR")}<small>FCFA • à vie</small></div>
        </div>
        <div class="pack-highlight">${p.highlight}</div>
        <ul class="check-list">
          ${p.features.map((f) => `<li>${f}</li>`).join("")}
        </ul>
        <div class="tag-row">
          ${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
        <button type="button" class="btn ${p.featured ? "btn-primary" : ""} btn-block" onclick="window.MOHAVEX_APP.buyPack('${p.id}')">
          ${state.auth.activePack === p.name ? "Pack Actif ✓" : p.btnText}
        </button>
      </div>
    `).join("");

    // Options membres
    $("#memberOptionsList").innerHTML = MEMBER_OPTIONS.map((o) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <h3>${o.title}</h3>
          <div class="pack-price" style="font-size:1.1rem;">${o.price.toLocaleString("fr-FR")} FCFA<small>${o.period}</small></div>
        </div>
        <p class="muted" style="margin-bottom:12px;">${o.desc}</p>
        <button type="button" class="btn btn-block" onclick="window.MOHAVEX_APP.buyOption('${o.id}')">
          Activer • ${o.price.toLocaleString("fr-FR")} FCFA
        </button>
      </div>
    `).join("");

    // Formations
    const filter = $("#courseFilter").value;
    const filteredCourses = state.courses.filter((c) => filter === "ALL" || c.category === filter);
    $("#coursesList").innerHTML = filteredCourses.map((c) => {
      const cpct = Math.round((c.completed / c.lessons) * 100);
      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
            <span class="badge">${c.category}</span>
            <strong>${formatMoney(c.price)}</strong>
          </div>
          <h3>${c.title}</h3>
          <p class="muted">Progression : ${c.completed}/${c.lessons} leçons (${cpct}%)</p>
          <div class="progress-bar"><div class="progress-fill" style="width:${cpct}%"></div></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
            <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.advanceCourse('${c.id}')">+1 Chapitre (+20 pts)</button>
            <button class="btn btn-sm" onclick="window.MOHAVEX_APP.buyCourse('${c.id}')">Payer (Komi Pay)</button>
          </div>
        </div>
      `;
    }).join("");

    // Shop
    $("#productsList").innerHTML = state.products.map((pr) => `
      <div class="card">
        <span class="badge">${pr.type}</span>
        <h3 style="margin-top:8px;">${pr.title}</h3>
        <p class="muted">Vendeur : ${pr.vendor}</p>
        <p style="font-weight:900;margin:8px 0;">${formatMoney(pr.price)}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-sm btn-primary" onclick="window.MOHAVEX_APP.buyProduct('${pr.id}')">Acheter</button>
          <button class="btn btn-sm" onclick="window.MOHAVEX_APP.simulateSale('${pr.id}')">Simuler commission</button>
        </div>
      </div>
    `).join("");

    // Niveaux
    $("#levelsList").innerHTML = cfg.levels.map((l) => `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${l.name}</strong>
          <span class="badge">+${Math.round(l.bonusRate * 100)}%</span>
        </div>
        <p class="muted" style="margin-top:6px;">${l.badge} • Dès ${l.minPoints} points</p>
      </div>
    `).join("");

    // Transactions
    $("#transactionsTableBody").innerHTML = state.transactions.map((t) => `
      <tr>
        <td>${t.date}</td>
        <td>${t.label}</td>
        <td><strong>${formatMoney(t.amount)}</strong></td>
        <td><span class="badge">${t.status}</span></td>
      </tr>
    `).join("");

    // Communauté
    $("#announcementsList").innerHTML = state.announcements.map((a) => `
      <div class="card">
        <span class="badge">${a.date}</span>
        <h3 style="margin-top:6px;">${a.title}</h3>
        <p class="muted">${a.content}</p>
      </div>
    `).join("");

    $("#testimonialsList").innerHTML = state.testimonials.map((t) => `
      <div class="card">
        <p>"${t.quote}"</p>
        <p class="muted" style="margin-top:6px;"><strong>${t.author}</strong> — ${t.role}</p>
      </div>
    `).join("");

    // Admin
    $("#adminStats").innerHTML = `
      <div class="card"><span class="muted">Komi Pay</span><div class="kpi-value">${cfg.komiPay.mode}</div></div>
      <div class="card"><span class="muted">Retraits</span><div class="kpi-value">${state.withdrawals.length}</div></div>
    `;
    $("#withdrawalsTableBody").innerHTML = state.withdrawals.length
      ? state.withdrawals.map((w) => `<tr><td>${w.id}</td><td>${w.date}</td><td>${w.method}</td><td>${formatMoney(w.amount)}</td><td>${w.status}</td></tr>`).join("")
      : `<tr><td colspan="5" class="muted">Aucune demande.</td></tr>`;

    $("#whatsappSupportLink").href = `https://wa.me/${cfg.brand.whatsappNumber}?text=${encodeURIComponent("Bonjour MOHAVEX.DIGITAL, besoin d'assistance.")}`;

    window.MOHAVEX_STORE.saveState(state);
  }

  window.MOHAVEX_APP = {
    go: goSection,
    async buyPack(packId) {
      const pack = PACKS.find((p) => p.id === packId);
      if (!pack) return;
      const res = await window.KOMI_PAY.initiatePayment({
        amount: pack.price,
        description: `Activation ${pack.name}`,
        customerEmail: state.member.email
      });
      if (!res.ok) return showToast(res.error);
      state.auth.activePack = pack.name;
      state.member.points += 50;
      state.transactions.unshift({
        id: res.reference,
        date: new Date().toISOString().slice(0, 10),
        label: `Activation ${pack.name}`,
        type: "Abonnement",
        amount: pack.price,
        status: res.status
      });
      showToast(`${pack.name} activé (${res.status}) !`);
      renderApp();
    },
    async buyOption(optId) {
      const opt = MEMBER_OPTIONS.find((o) => o.id === optId);
      if (!opt) return;
      const res = await window.KOMI_PAY.initiatePayment({
        amount: opt.price,
        description: `Option ${opt.title}`,
        customerEmail: state.member.email
      });
      if (!res.ok) return showToast(res.error);
      state.transactions.unshift({
        id: res.reference,
        date: new Date().toISOString().slice(0, 10),
        label: `Option ${opt.title}`,
        type: "Option",
        amount: opt.price,
        status: res.status
      });
      showToast(`Option ${opt.title} enregistrée !`);
      renderApp();
    },
    advanceCourse(id) {
      const c = state.courses.find((x) => x.id === id);
      if (!c || c.completed >= c.lessons) return;
      c.completed += 1;
      state.member.points += 20;
      showToast("+20 points gagnés !");
      renderApp();
    },
    async buyCourse(id) {
      const c = state.courses.find((x) => x.id === id);
      if (!c) return;
      const res = await window.KOMI_PAY.initiatePayment({ amount: c.price, description: c.title, customerEmail: state.member.email });
      if (!res.ok) return showToast(res.error);
      state.transactions.unshift({ id: res.reference, date: new Date().toISOString().slice(0, 10), label: c.title, amount: c.price, status: res.status });
      showToast("Inscription enregistrée !");
      renderApp();
    },
    async buyProduct(id) {
      const p = state.products.find((x) => x.id === id);
      if (!p) return;
      const res = await window.KOMI_PAY.initiatePayment({ amount: p.price, description: p.title, customerEmail: state.member.email });
      if (!res.ok) return showToast(res.error);
      state.transactions.unshift({ id: res.reference, date: new Date().toISOString().slice(0, 10), label: p.title, amount: p.price, status: res.status });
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
      showToast(`Commission reçue : +${formatMoney(gain)}`);
      renderApp();
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    $("#nextOnboardingBtn").addEventListener("click", () => {
      if (slideIndex < ONBOARDING_SLIDES.length - 1) {
        slideIndex += 1;
        renderOnboarding();
      }
    });

    $("#skipOnboardingBtn").addEventListener("click", () => {
      state.auth.seenOnboarding = true;
      window.MOHAVEX_STORE.saveState(state);
      updateScreens();
    });

    $("#goLoginBtn").addEventListener("click", () => {
      isRegisterMode = false;
      state.auth.seenOnboarding = true;
      window.MOHAVEX_STORE.saveState(state);
      updateScreens();
    });

    $("#goRegisterBtn").addEventListener("click", () => {
      isRegisterMode = true;
      $("#authTitle").textContent = "Créer un compte";
      $("#authSubmitBtn").textContent = "S'inscrire";
      state.auth.seenOnboarding = true;
      window.MOHAVEX_STORE.saveState(state);
      updateScreens();
    });

    $("#toggleAuthModeBtn").addEventListener("click", () => {
      isRegisterMode = !isRegisterMode;
      $("#authTitle").textContent = isRegisterMode ? "Créer un compte" : "Connexion";
      $("#authSubmitBtn").textContent = isRegisterMode ? "S'inscrire" : "Se connecter";
      $("#toggleAuthModeBtn").textContent = isRegisterMode
        ? "Déjà un compte ? Se connecter"
        : "Vous n'avez pas de compte ? S'inscrire";
    });

    $("#authForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.member.email = $("#authEmail").value.trim();
      state.auth.loggedIn = true;
      if (!isRegisterMode) state.auth.profileCompleted = true;
      window.MOHAVEX_STORE.saveState(state);
      updateScreens();
    });

    $("#quickDemoBtn").addEventListener("click", () => {
      state.auth.seenOnboarding = true;
      state.auth.loggedIn = true;
      state.auth.profileCompleted = true;
      window.MOHAVEX_STORE.saveState(state);
      updateScreens();
    });

    $("#profileSetupForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.member.name = $("#setupFullName").value.trim();
      state.auth.phone = $("#setupPhone").value.trim();
      state.auth.country = $("#setupCountry").value;
      state.auth.profileCompleted = true;
      window.MOHAVEX_STORE.saveState(state);
      showToast("Profil enregistré avec succès !");
      updateScreens();
    });

    $("#openDrawerBtn").addEventListener("click", openDrawer);
    $("#closeDrawerBtn").addEventListener("click", closeDrawer);
    $("#drawerBackdrop").addEventListener("click", closeDrawer);

    $$(".drawer-item").forEach((btn) => {
      btn.addEventListener("click", () => goSection(btn.dataset.section));
    });

    $("#themeToggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      renderApp();
    });

    $("#courseFilter").addEventListener("change", renderApp);

    $("#copyRefBtn").addEventListener("click", () => {
      navigator.clipboard?.writeText($("#affiliateLinkInput").value).catch(() => {});
      state.referralClicks += 1;
      showToast("Lien copié !");
      renderApp();
    });

    $("#withdrawForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const amount = Number($("#withdrawAmount").value);
      const method = $("#withdrawMethod").value;
      if (!amount || amount > state.member.availableBalance) {
        return showToast("Montant invalide ou solde insuffisant.");
      }
      state.member.availableBalance -= amount;
      state.withdrawals.unshift({
        id: `WDR-${Date.now().toString().slice(-4)}`,
        date: new Date().toISOString().slice(0, 10),
        method,
        amount,
        status: "En traitement"
      });
      $("#withdrawAmount").value = "";
      showToast("Demande de retrait envoyée !");
      renderApp();
    });

    $("#announcementForm").addEventListener("submit", (e) => {
      e.pr
