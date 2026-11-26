(() => {
  async function initiatePayment({ amount, description, customerEmail, reference }) {
    const cfg = window.MOHAVEX_CONFIG?.komiPay || {};
    const txRef = reference || `KPX-${Date.now()}`;

    if (!amount || Number(amount) <= 0) {
      return { ok: false, error: "Montant invalide pour Komi Pay." };
    }

    if (cfg.mode === "live" && cfg.checkoutUrl && !cfg.checkoutUrl.includes("example")) {
      try {
        const res = await fetch(cfg.checkoutUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Public-Key": cfg.publicKey || ""
          },
          body: JSON.stringify({
            amount: Number(amount),
            currency: window.MOHAVEX_CONFIG?.brand?.currency || "FCFA",
            description,
            customerEmail,
            reference: txRef
          })
        });

        if (!res.ok) {
          return { ok: false, error: "Échec de l'initialisation Komi Pay." };
        }

        const data = await res.json();
        return {
          ok: true,
          mode: "live",
          reference: data.reference || txRef,
          checkoutUrl: data.checkoutUrl || null,
          status: data.status || "En attente de confirmation"
        };
      } catch (err) {
        return { ok: false, error: `Erreur réseau Komi Pay : ${err.message}` };
      }
    }

    return {
      ok: true,
      mode: "sandbox_ready",
      reference: txRef,
      checkoutUrl: null,
      status: "Confirmé (Test local)",
      message: "Paiement enregistré en mode test Komi Pay. Passez mode='live' avec vos clés après validation du compte."
    };
  }

  window.KOMI_PAY = {
    initiatePayment
  };
})();
          
