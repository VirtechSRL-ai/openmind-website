// Local, versioned consent. Optional integrations start only through apply().
(() => {
  "use strict";
  if (document.getElementById("cookie-controls")) return;
  const config = {
    "domain": "open-mind.dev",
    "color": "#20316c",
    "intro": "Con il tuo consenso OpenMind usa PostHog, Google Tag Manager e Vercel Analytics per misurare visite e interazioni.",
    "options": {
      "analytics": {
        "label": "Statistiche",
        "info": "<a href=\"https://posthog.com/privacy\" target=\"_blank\" rel=\"noopener noreferrer\">PostHog</a> misura visite e interazioni per migliorare il sito. Gli identificativi di analisi restano in memoria per la pagina aperta. <a href=\"https://policies.google.com/privacy?hl=it\" target=\"_blank\" rel=\"noopener noreferrer\">Google</a> Tag Manager gestisce i tag di misurazione. <a href=\"https://vercel.com/docs/analytics/privacy-policy\" target=\"_blank\" rel=\"noopener noreferrer\">Vercel Analytics</a> produce statistiche sul traffico."
      }
    },
    "notice": "I fornitori possono trattare indirizzo IP, identificativi ed eventi di navigazione anche fuori dallo Spazio economico europeo. La revoca interrompe le nuove raccolte e ricarica la pagina. I dati già trasmessi restano soggetti alle informative dei fornitori. Per questo sito il referente è Virtech S.r.l. Puoi scrivere a <a href=\"mailto:info@virtechsrl.com\">info@virtechsrl.com</a>. ",
    "technical": "Una preferenza di sessione evita di ripetere l’introduzione."
  };
  const key = "cookie-options:v1";
  const categories = Object.keys(config.options);
  const allowed = (record, name) => record?.choices?.[name] === true;
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      const age = Date.now() - record.at;
      if (record.version === 1 && age >= 0 && age < 184 * 86400000 &&
          categories.every(name => typeof record.choices[name] === "boolean")) return record;
      localStorage.removeItem(key);
    } catch { /* Missing or disabled storage means no prior permission. */ }
    return null;
  }

  let saved = read();
  const host = document.createElement("div");
  host.id = "cookie-controls";
  const root = host.attachShadow({ mode: "open" });
  document.body.appendChild(host);
  const choices = config.options;
  const options = categories.map(name => `
    <label><input type="checkbox" id="${name}"><span><strong>${choices[name].label}</strong>
      <span class="detail">${choices[name].info}</span></span></label>`).join("");
  root.innerHTML = `
    <style>
      :host {all:initial; color-scheme:light; font: 15px/1.48 system-ui,sans-serif; color:#1e2836}
      * {box-sizing:border-box} [hidden]{display:none!important}
      section, #manage {position:fixed; z-index:2147483645; left:14px; bottom:max(14px,env(safe-area-inset-bottom)); background:white;
        border:1px solid #d5d9de; box-shadow:0 6px 26px #0e233323}
      section {padding:22px; border-radius:17px; width:min(475px,calc(100vw - 28px)); max-height:85vh; max-height:85dvh; overflow:auto; overscroll-behavior:contain}
      h2 {margin:0 36px 8px 0; font-size:20px; letter-spacing:-.4px;line-height:1.3}
      p {margin:8px 0 12px} a,button {color:${config.color}} a {text-decoration:underline}
      button {font:inherit; font-size:14px; font-weight:600; background:none; cursor:pointer; padding:10px 12px; min-height:42px; border:1px solid currentColor; border-radius:9px}
      #close {position:absolute; right:6px; top:5px; font:24px/1 system-ui; border:none; width:44px; height:44px}
      #manage {font-size:13px; padding:7px 13px; min-height:38px; border-radius:22px}
      .actions {display:grid; grid-template-columns:1fr 1fr; gap:9px}
      .actions button {color:#fff; background:${config.color}; border:none}
      #more {padding:0 2px; margin:0 0 9px; text-decoration:underline; text-underline-offset:3px; border:none}
      #save {width:100%;margin:12px 0}
      label {display:flex; align-items:start; gap:10px; padding:12px 0; border-top:1px solid #e1e4e9; cursor:pointer}
      input {flex:none; width:19px; height:19px; margin:2px 0; accent-color:${config.color}}
      .detail {display:block; font-size:14px; margin-top:3px; color:#424f5b}
      :focus-visible {outline:3px solid #2273da; outline-offset:2px}
      @media(max-width:450px){section{padding:17px} .actions button{padding-inline:6px}}
    </style>
    <button id="manage" hidden>Gestisci cookie</button>
    <section role="dialog" aria-labelledby="cookie-title" aria-describedby="intro" hidden>
      <button id="close" aria-label="Chiudi e mantieni le preferenze attuali">×</button>
      <h2 id="cookie-title">Le tue scelte sui cookie</h2>
      <p id="intro">${config.intro} Puoi continuare senza accettare. La prima volta, chiudendo con la × lasci attivi solo i servizi necessari.</p>
      <button id="more" aria-controls="details" aria-expanded="false">Personalizza e leggi l’informativa</button>
      <div id="details" hidden>
        <p class="detail"><strong>Necessari · sempre attivi</strong><br>Il sito conserva la scelta e la data in questo browser per 184 giorni (localStorage, cookie-options:v1). Puoi modificare o revocare il consenso con “Gestisci cookie”. Se cancelli i dati del sito, la richiesta ricompare. ${config.technical || ""}</p>
        ${options}
        <p class="detail">${config.notice}</p>
        <button id="save">Salva le scelte</button>
      </div>
      <div class="actions"><button id="reject">Rifiuta tutti</button><button id="accept">Accetta tutti</button></div>
    </section>`;
  const el = id => root.getElementById(id);
  const panel = root.querySelector("section");
  function expand(value) {
    el("details").hidden = !value;
    el("more").setAttribute("aria-expanded", String(value));
    el("more").textContent = value ? "Nascondi dettagli" : "Personalizza e leggi l’informativa";
  }
  function show(detail) {
    for (const name of categories) el(name).checked = allowed(saved, name);
    expand(detail);
    panel.hidden = false;
    el("manage").hidden = true;
    panel.scrollTop = 0;
    if (detail) el(categories[0]).focus({ preventScroll: true });
  }
  function hide() {
    panel.hidden = true;
    el("manage").hidden = false;
  }
  function choose(value) {
    const choices = Object.fromEntries(categories.map(name => [name, value ?? el(name).checked]));
    const record = { version: 1, at: Date.now(), choices };
    try { localStorage.setItem(key, JSON.stringify(record)); }
    catch { /* In this case the choice only lasts for this page. */ }
    hide();
    el("manage").focus({preventScroll:true});
    apply(record);
  }
  function close() {
    if (!saved) return choose(false);
    hide();
    el("manage").focus({preventScroll:true});
  }
  el("more").onclick = () => expand(el("details").hidden);
  el("close").onclick = close;
  el("accept").onclick = () => choose(true);
  el("reject").onclick = () => choose(false);
  el("save").onclick = () => choose();
  el("manage").onclick = () => show(true);
  root.addEventListener("keydown", event => { if (!panel.hidden && event.key === "Escape") close(); });
  document.addEventListener("click", event => {
    if (event.target.closest?.('[data-cookie-settings]')) {
      event.preventDefault();
      show(true);
    }
  });
  window.addEventListener("storage", event => {
    if (event.key === key || event.key === null) {
      const record = read();
      apply(record);
      if (record) hide(); else show(false);
    }
  });

  function clearCookies(pattern) {
    try {
      for (const part of document.cookie.split(";")) {
        const name = part.split("=")[0].trim();
        if (!pattern.test(name)) continue;
        for (const domain of ["", location.hostname, config.domain]) {
          document.cookie = name + "=; Path=/; Max-Age=0" + (domain ? "; Domain=" + domain : "");
        }
      }
    } catch { /* Cookies can be unavailable. */ }
  }
  let current = {};
  function apply(record) {
    const next = Object.fromEntries(categories.map(name => [name, allowed(record, name)]));
    const withdrawn = categories.some(name => current[name] && !next[name]);
    saved = record;
    window.siteChoices = next;
    for (const name of categories) document.documentElement.dataset[name + "Consent"] = String(next[name]);
    if (!next.analytics) {
      // A blocked or partially loaded analytics SDK must never prevent revocation.
      try {
        if (current.analytics && window.posthog?.__loaded) window.posthog.opt_out_capturing?.();
      } catch { /* Continue clearing local state and unload the page. */ }
      clearCookies(/^(?:ph_phc_|_ga(?:_|$)|_gid$|_gat)/);
      try {
        for (const storage of [localStorage, sessionStorage]) {
          for (const name of Object.keys(storage)) {
            if (/^(?:ph_phc_|__ph_opt_in_out_phc_)/.test(name)) storage.removeItem(name);
          }
        }
      } catch { /* Storage may be disabled. */ }
    }
    window.dispatchEvent(new CustomEvent("site-choices", { detail: next }));
    if (withdrawn) {
      location.reload();
      return;
    }
    if (next.analytics && !current.analytics) {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const gtm = document.createElement("script");
      gtm.async = true;
      gtm.src = "https://www.googletagmanager.com/gtm.js?id=GTM-NHMMSNHR";
      document.head.appendChild(gtm);
    }
    current = next;
  }
  if (saved) hide(); else show(false);
  apply(saved);
})();
