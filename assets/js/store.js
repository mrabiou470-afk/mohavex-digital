(() => {
  const STORAGE_KEY = "mohavex_digital_state_v1";

  const defaultState = {
    theme: "dark",
    role: "member",
    member: {
      id: "MHX-1001",
      name: "Membre MOHAVEX",
      email: "membre@mohavex.digital",
      refCode: "MHX-REF-1001",
      points: 120,
      availableBalance: 25000,
      pendingBalance: 0,
      totalEarned: 25000
    },
    courses: [
      { id: "c1", title: "Marketing Digital & Acquisition", category: "Marketing Digital", lessons: 6, completed: 4, price: 15000, commissionRate: 0.20 },
      { id: "c2", title: "Intelligence Artificielle Pratique", category: "IA", lessons: 5, completed: 2, price: 20000, commissionRate: 0.20 },
      { id: "c3", title: "Création Web & Déploiement", category: "Création Web", lessons: 8, completed: 1, price: 25000, commissionRate: 0.25 },
      { id: "c4", title: "E-Commerce, Freelancing & Entrepreneuriat", category: "Entrepreneuriat", lessons: 6, completed: 0, price: 18000, commissionRate: 0.20 }
    ],
    products: [
      { id: "p1", title: "Pack Templates Business & Pitch", type: "Produit numérique", vendor: "Studio MOHAVEX", price: 10000, commissionRate: 0.20 },
      { id: "p2", title: "Audit Landing Page & Tunnel", type: "Service digital", vendor: "Équipe MOHAVEX", price: 30000, commissionRate: 0.25 },
      { id: "p3", title: "Guide Lancement Produit Digital", type: "Formation courte", vendor: "MOHAVEX Academy", price: 12000, commissionRate: 0.20 }
    ],
    transactions: [
      {
        id: "TXN-801",
        date: "2026-11-20",
        label: "Vente éligible — Pack Templates Business",
        type: "Commission vente",
        amount: 2000,
        status: "Confirmé",
        gateway: "Komi Pay"
      },
      {
        id: "TXN-802",
        date: "2026-11-22",
        label: "Solde initial vérifié",
        type: "Crédit",
        amount: 23000,
        status: "Confirmé",
        gateway: "Système"
      }
    ],
    withdrawals: [],
    announcements: [
      {
        id: "a1",
        title: "Déploiement progressif MOHAVEX.DIGITAL",
        date: "2026-11-26",
        content: "Socle prêt pour GitHub + Cloudflare Pages et intégration Komi Pay."
      },
      {
        id: "a2",
        title: "Session Live : Structurer une offre digitale",
        date: "2026-11-29",
        content: "Rendez-vous communautaire et questions-réponses."
      }
    ],
    testimonials: [
      {
        id: "t1",
        author: "Aïcha K.",
        role: "Entrepreneure",
        quote: "Interface claire sur téléphone et parcours structuré pour organiser mes offres numériques.",
        approved: true
      }
    ],
    referralClicks: 14,
    qualifiedSales: 1
  };

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneData(defaultState);
      return Object.assign(cloneData(defaultState), JSON.parse(raw));
    } catch {
      return cloneData(defaultState);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function resetState() {
    const fresh = cloneData(defaultState);
    saveState(fresh);
    return fresh;
  }

  function getCurrentLevel(points, levels) {
    let current = levels[0];
    for (const lvl of levels) {
      if (points >= lvl.minPoints) current = lvl;
    }
    const idx = levels.findIndex((l) => l.name === current.name);
    const next = levels[idx + 1] || null;
    return { current, next };
  }

  window.MOHAVEX_STORE = {
    loadState,
    saveState,
    resetState,
    getCurrentLevel
  };
})();
        
