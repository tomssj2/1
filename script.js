// Funky Cow — small interactions: mobile nav, menu tabs, EN/EL language toggle.

(function () {
  // ---------- Mobile nav ----------
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );

  // ---------- Menu tabs ----------
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));

  function selectTab(tab) {
    tabs.forEach((t) => {
      const selected = t === tab;
      t.setAttribute("aria-selected", String(selected));
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !selected;
    });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (e) => {
      let next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (next) {
        e.preventDefault();
        next.focus();
        selectTab(next);
      }
    });
  });

  // ---------- Year ----------
  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------- Language (EN / EL) ----------
  const el = {
    "nav.menu": "Μενού",
    "nav.order": "Παραγγελία",
    "nav.account": "Σύνδεση",
    "nav.story": "Η ιστορία μας",
    "nav.visit": "Επίσκεψη",
    "nav.jobs": "Εργασία",

    "hero.eyebrow": "Οικογενειακό diner · Νάουσα",
    "hero.l1": "Smash.",
    "hero.l2": "Shake.",
    "hero.l3": "Repeat.",
    "hero.lead": "Smash burgers με τραγανές άκρες, ψημένα στη στιγμή στο πλατό, πηχτά milkshakes φτιαγμένα στο χέρι και καλή διάθεση — κατευθείαν από ένα αμερικάνικο diner των '50s.",
    "hero.order": "Παράγγειλε για παραλαβή",
    "hero.cta1": "Δες το μενού",
    "hero.cta2": "Βρες μας",
    "hero.sticker1": "100% μοσχάρι",
    "hero.sticker2": "Shakes στο χέρι",

    "menu.title": "Το Μενού",
    "menu.sub": "Κάθε burger πατιέται τη στιγμή της παραγγελίας σε καυτό πλατό για τραγανή, καραμελωμένη κρούστα.",
    "menu.tab1": "Burgers",
    "menu.tab2": "Πατάτες & Sauces",
    "menu.tab3": "Shakes & Ποτά",
    "menu.i1": "Brioche ψωμάκι, ένα μοσχαρίσιο μπιφτέκι, καπνιστό μπέικον, τηγανητό αυγό, πίκλες, ντομάτα, cheddar, funky cow sauce.",
    "menu.i2": "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, iceberg, πίκλες, μουστάρδα funky, κέτσαπ funky.",
    "menu.i3": "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, καπνιστό μπέικον, καραμελωμένα κρεμμύδια, iceberg, funky cow sauce.",
    "menu.i4": "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, καπνιστό μπέικον, jalapeños, ντομάτα, iceberg, funky cow sauce.",
    "menu.i5": "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, cheddar, sriracha, ντομάτα, βουτυρένια μανιτάρια portobello, ρόκα, truffle mayo, parmesan sauce.",
    "menu.i6": "Brioche ψωμάκι, χειροποίητο παναρισμένο φιλέτο κοτόπουλο, σπιτική coleslaw, funky cow sauce.",
    "menu.i7": "Brioche ψωμάκι, χειροποίητο παναρισμένο φιλέτο κοτόπουλο, caesar sauce, iceberg, ρόκα, ντομάτα.",
    "menu.i8": "Πρόσθεσε πατάτες σε οποιοδήποτε burger",
    "menu.i9": "Extra μπιφτέκι",
    "menu.i10": "Extra καπνιστό μπέικον",
    "menu.i11": "Extra τηγανητό αυγό",
    "menu.i12": "Extra υλικά (ένα υλικό)",
    "menu.i13": "Ρόκα, μανιτάρια, πίκλες, jalapeños, καραμελωμένα κρεμμύδια, παρμεζάνα.",
    "menu.i14": "Τραγανές πατάτες με κέτσαπ funky.",
    "menu.i15": "Πατάτες crinkle-cut με σπιτικό μείγμα μπαχαρικών και funky cow sauce στο πλάι.",
    "menu.i16": "Πατάτες με cheddar sauce, καπνιστό μπέικον και πίκλες, με funky cow sauce στο πλάι.",
    "menu.i17": "Αναψυκτικά / Ποτά",
    "menu.i18": "Νερό",
    "menu.mild": "Ήπια πικάντικο",
    "menu.hot": "Πικάντικο",
    "menu.note": "Για πληροφορίες σχετικά με τα αλλεργιογόνα, απευθυνθείτε στο προσωπικό μας.",

    "story.title": "Υπόθεση Οικογενειακή",
    "story.p1": "Το Funky Cow είναι ένα μικρό, οικογενειακό μαγαζί στην καρδιά της Νάουσας. Ερωτευτήκαμε το κλασικό αμερικάνικο diner — τα κόκκινα καθίσματα, τα καρό πατώματα, το τσιτσίρισμα στο πλατό — και αποφασίσαμε ότι η πόλη μας χρειαζόταν ένα δικό της.",
    "story.p2": "Το κρατάμε απλό: ποιοτικό μοσχάρι που πατιέται φρέσκο για κάθε παραγγελία, shakes με αληθινό παγωτό και ζεστό καλωσόρισμα για όποιον περάσει την πόρτα. Κάτσε στο σκαμπό — είσαι πια μέρος της οικογένειας.",
    "story.f1": "Φρέσκο στη στιγμή",
    "story.f2": "Αληθινό παγωτό",
    "story.f3": "Οικογενειακή συνταγή",

    "visit.title": "Έλα να μας δεις",
    "visit.where": "Πού",
    "visit.addr1": "Πλατεία Καρατάσου 4",
    "visit.addr2": "Νάουσα",
    "visit.map": "Άνοιγμα χάρτη",
    "visit.hours": "Προσωρινό ωράριο",
    "visit.d1": "Καθημερινά",
    "visit.phone": "Τηλεφωνικές παραγγελίες",
    "visit.pickup": "Μόνο για παραλαβή από το κατάστημα.",
    "visit.say": "Πες ένα γεια",
    "visit.dm": "Ερωτήσεις, μεγάλες παραγγελίες ή απλά ένα γεια; Στείλε μας DM.",

    "jobs.title": "Join the Funky Crew",
    "jobs.sub": "Ψάχνουμε άτομα! Έλα στην ομάδα μας.",
    "jobs.r1": "Κουζίνα / Grill",
    "jobs.r1d": "Προετοιμασία και στήσιμο burger",
    "jobs.r2": "Ταμείο / Εξυπηρέτηση",
    "jobs.r2d": "Συναρμολόγηση & συσκευασία",
    "jobs.note": "Εμπειρία στην κουζίνα επιθυμητή.",
    "jobs.cta": "Στείλε μας DM",

    "footer.made": "Οικογενειακή επιχείρηση στη Νάουσα",
  };

  const nodes = document.querySelectorAll("[data-i18n]");
  const en = {};
  nodes.forEach((n) => (en[n.dataset.i18n] = n.textContent.trim()));
  const dict = { en, el };

  // Prices are written "€4.20" in the HTML; Greek shows them as "4,20€".
  const prices = Array.from(document.querySelectorAll(".price"), (n) => [n, n.textContent]);

  // Chili icons carry their meaning as a label for screen readers.
  const chilies = Array.from(document.querySelectorAll(".chili"), (n) => [n, n.getAttribute("aria-label")]);
  const chiliEl = { "Just a bit spicy": el["menu.mild"], "Spicy": el["menu.hot"] };

  const langBtn = document.querySelector(".lang-toggle");

  function setLang(lang) {
    nodes.forEach((n) => {
      const text = dict[lang][n.dataset.i18n];
      if (text) n.textContent = text;
    });
    prices.forEach(([n, text]) => {
      n.textContent = lang === "el" ? text.replace("€", "").replace(".", ",") + "€" : text;
    });
    chilies.forEach(([n, label]) => n.setAttribute("aria-label", lang === "el" ? chiliEl[label] : label));
    document.documentElement.lang = lang;
    langBtn.querySelectorAll("[data-lang]").forEach((s) =>
      s.classList.toggle("active", s.dataset.lang === lang)
    );
    try { localStorage.setItem("fc-lang", lang); } catch (e) {}
  }

  langBtn.addEventListener("click", () =>
    setLang(document.documentElement.lang === "el" ? "en" : "el")
  );

  let saved = null;
  try { saved = localStorage.getItem("fc-lang"); } catch (e) {}
  const browserLang = (navigator.language || "").startsWith("el") ? "el" : "en";
  setLang(saved === "el" || saved === "en" ? saved : browserLang);
})();
