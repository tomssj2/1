// Funky Cow — takeaway order page.
//
// NOT CONNECTED YET: sendOrder() is the only place that needs a back end. Until it
// really delivers the order and returns true, customers are told to phone it in.
//
// Prices are in cents. Keep them the same as the menu in index.html.

(function () {
  async function sendOrder(order) {
    return false;
  }

  const OPEN = 17 * 60;       // 17:00, shop time
  const CLOSE = 23 * 60;      // 23:00
  const PREP = 20;            // minutes needed before the first pickup
  const SLOT = 15;            // minutes between pickup times
  const MAX_QTY = 20;

  // ---------- Menu ----------
  // A text is either one string for both languages or [English, Greek].

  const PARTS = {
    bacon: ["smoked bacon", "καπνιστό μπέικον"],
    egg: ["fried egg", "τηγανητό αυγό"],
    pickles: ["pickles", "πίκλες"],
    tomato: ["tomato", "ντομάτα"],
    cheddar: "cheddar",
    cow: "funky cow sauce",
    iceberg: "iceberg",
    mustard: ["funky mustard", "μουστάρδα funky"],
    ketchup: ["funky ketchup", "κέτσαπ funky"],
    onions: ["caramelized onions", "καραμελωμένα κρεμμύδια"],
    jalapenos: "jalapeños",
    sriracha: "sriracha",
    mushrooms: ["mushrooms", "μανιτάρια"],
    arugula: ["arugula", "ρόκα"],
    truffle: "truffle mayo",
    parmsauce: "parmesan sauce",
    coleslaw: "coleslaw",
    caesar: "caesar sauce",
    spice: ["spice mix", "μείγμα μπαχαρικών"],
    cheddarsauce: "cheddar sauce",
  };

  const EXTRAS = {
    fries: { name: ["Fries", "Πατάτες"], price: 80, group: "side" },
    xpatty: { name: ["Extra patty", "Extra μπιφτέκι"], price: 150, group: "extra" },
    xbacon: { name: ["Extra smoked bacon", "Extra καπνιστό μπέικον"], price: 80, group: "extra" },
    xcheddar: { name: "Extra cheddar", price: 50, group: "extra" },
    xegg: { name: ["Extra fried egg", "Extra τηγανητό αυγό"], price: 50, group: "extra" },
    tarugula: { name: ["Arugula", "Ρόκα"], price: 50, group: "topping" },
    tmushrooms: { name: ["Mushrooms", "Μανιτάρια"], price: 50, group: "topping" },
    tpickles: { name: ["Pickles", "Πίκλες"], price: 50, group: "topping" },
    tjalapenos: { name: "Jalapeños", price: 50, group: "topping" },
    tonions: { name: ["Caramelized onions", "Καραμελωμένα κρεμμύδια"], price: 50, group: "topping" },
    tparmesan: { name: ["Parmesan", "Παρμεζάνα"], price: 50, group: "topping" },
  };

  // "has" lists what a customer can leave out. Items with "has" get an Edit button.
  const MENU = [
    { id: "burgers", name: "Smash Burgers", items: [
      { id: "holy-egg", name: "Holy Egg", price: 420, chili: 1, has: ["bacon", "egg", "pickles", "tomato", "cheddar", "cow"],
        desc: ["Brioche bun, one beef patty, smoked bacon, fried egg, pickles, tomato, cheddar, funky cow sauce.", "Brioche ψωμάκι, ένα μοσχαρίσιο μπιφτέκι, καπνιστό μπέικον, τηγανητό αυγό, πίκλες, ντομάτα, cheddar, funky cow sauce."] },
      { id: "funky-cheese", name: "Funky Cheese", price: 520, has: ["cheddar", "iceberg", "pickles", "mustard", "ketchup"],
        desc: ["Brioche bun, two beef patties, double cheddar, iceberg, pickles, funky mustard, funky ketchup.", "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, iceberg, πίκλες, μουστάρδα funky, κέτσαπ funky."] },
      { id: "dirty-cow", name: "Dirty Cow", price: 620, has: ["cheddar", "bacon", "onions", "iceberg", "cow"],
        desc: ["Brioche bun, two beef patties, double cheddar, smoked bacon, caramelized onions, iceberg, funky cow sauce.", "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, καπνιστό μπέικον, καραμελωμένα κρεμμύδια, iceberg, funky cow sauce."] },
      { id: "moo-diablo", name: "Moo Diablo", price: 620, chili: 2, has: ["cheddar", "bacon", "jalapenos", "tomato", "iceberg", "cow"],
        desc: ["Brioche bun, two beef patties, double cheddar, smoked bacon, jalapeños, tomato, iceberg, funky cow sauce.", "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, διπλό cheddar, καπνιστό μπέικον, jalapeños, ντομάτα, iceberg, funky cow sauce."] },
      { id: "truffle-trouble", name: "Truffle Trouble", price: 670, chili: 1, has: ["cheddar", "sriracha", "tomato", "mushrooms", "arugula", "truffle", "parmsauce"],
        desc: ["Brioche bun, two beef patties, cheddar, sriracha, tomato, buttery portobello mushrooms, arugula, truffle mayo, parmesan sauce.", "Brioche ψωμάκι, δύο μοσχαρίσια μπιφτέκια, cheddar, sriracha, ντομάτα, βουτυρένια μανιτάρια portobello, ρόκα, truffle mayo, parmesan sauce."] },
    ] },
    { id: "chicken", name: "Crispy Chicken", items: [
      { id: "funky-chick", name: "Funky Chick", price: 520, chili: 1, has: ["coleslaw", "cow"],
        desc: ["Brioche bun, hand-breaded chicken fillet, homemade coleslaw, funky cow sauce.", "Brioche ψωμάκι, χειροποίητο παναρισμένο φιλέτο κοτόπουλο, σπιτική coleslaw, funky cow sauce."] },
      { id: "caesar-crunch", name: "Caesar Crunch", price: 520, has: ["caesar", "iceberg", "arugula", "tomato"],
        desc: ["Brioche bun, hand-breaded chicken fillet, caesar sauce, iceberg, arugula, tomato.", "Brioche ψωμάκι, χειροποίητο παναρισμένο φιλέτο κοτόπουλο, caesar sauce, iceberg, ρόκα, ντομάτα."] },
    ] },
    { id: "fries", name: "Fries", items: [
      { id: "classic-fries", name: "Classic Fries", price: 200, has: ["ketchup"], desc: ["Crispy fries with funky ketchup.", "Τραγανές πατάτες με κέτσαπ funky."] },
      { id: "funky-fries", name: "Funky Fries", price: 250, has: ["spice", "cow"], desc: ["Crinkle-cut fries with our homemade spice mix and funky cow sauce on the side.", "Πατάτες crinkle-cut με σπιτικό μείγμα μπαχαρικών και funky cow sauce στο πλάι."] },
      { id: "dirty-fries", name: "Dirty Fries", price: 400, has: ["cheddarsauce", "bacon", "pickles", "cow"], desc: ["Fries with cheddar sauce, smoked bacon and pickles, with funky cow sauce on the side.", "Πατάτες με cheddar sauce, καπνιστό μπέικον και πίκλες, με funky cow sauce στο πλάι."] },
    ] },
    { id: "sauces", name: "Extra Sauces", items: [
      { id: "s-ketchup", name: "Funky Ketchup", price: 50 },
      { id: "s-mustard", name: "Funky Honey Mustard", price: 50 },
      { id: "s-cow", name: "Funky Cow Sauce", price: 50, chili: 1 },
    ] },
    { id: "shakes", name: "Milkshakes", items: [
      { id: "choc-shake", name: "Chocolate Shake", price: 350 },
      { id: "van-shake", name: "Vanilla Strawberry Shake", price: 350 },
    ] },
    { id: "drinks", name: ["Soft Drinks & Beer", "Αναψυκτικά / Ποτά"], items: [
      { id: "coke", name: "Coca-Cola", size: "330 ml", price: 170 },
      { id: "coke-zero", name: "Coca-Cola Zero", size: "330 ml", price: 170 },
      { id: "fanta", name: "Fanta", size: "330 ml", price: 170 },
      { id: "sprite", name: "Sprite", size: "330 ml", price: 170 },
      { id: "amita", name: "Amita Motion", size: "330 ml", price: 200 },
      { id: "monster", name: "Monster Energy", size: "500 ml", price: 220 },
      { id: "monster-white", name: "Monster Ultra White", size: "500 ml", price: 220 },
      { id: "alpha", name: "Alpha Beer", size: "330 ml", price: 200 },
      { id: "water", name: ["Water", "Νερό"], size: "500 ml", price: 50 },
    ] },
  ];
  const FRIES = MENU.find((c) => c.id === "fries").items;
  // Fries take the same extras as burgers, except more fries or a patty.
  const canAdd = (item, extra) => !(FRIES.includes(item) && (extra === "fries" || extra === "xpatty"));
  const BURGERS = MENU.filter((c) => c.id === "burgers" || c.id === "chicken").flatMap((c) => c.items);
  const ITEMS = Object.fromEntries(MENU.flatMap((c) => c.items).map((i) => [i.id, i]));

  // ---------- Words ----------

  const WORDS = {
    pageTitle: ["Order for pickup · Funky Cow · Naousa", "Παραγγελία για παραλαβή · Funky Cow · Νάουσα"],
    title: ["Order for pickup", "Παραγγελία για παραλαβή"],
    where: ["Pickup from Karatasou Square 4, Naousa.", "Παραλαβή από Πλατεία Καρατάσου 4, Νάουσα."],
    openNow: ["Open now until 23:00.", "Ανοιχτά τώρα έως τις 23:00."],
    closedNow: ["Closed now. Open every day 17:00–23:00.", "Κλειστά τώρα. Καθημερινά 17:00–23:00."],
    cats: ["Menu categories", "Κατηγορίες μενού"],
    lang: ["EN / ΕΛ, switch to Greek", "EN / ΕΛ, αλλαγή σε αγγλικά"],
    yourOrder: ["Your order", "Η παραγγελία σου"],
    empty: ["Nothing here yet. Add something from the menu.", "Δεν έχεις προσθέσει κάτι ακόμα. Διάλεξε από το μενού."],
    add: ["Add", "Προσθήκη"],
    inOrder: ["in your order", "στην παραγγελία"],
    less: ["One less", "Ένα λιγότερο"],
    more: ["One more", "Ένα ακόμα"],
    edit: ["Edit", "Αλλαγές"],
    without: ["No", "Χωρίς"],
    total: ["Total", "Σύνολο"],
    pickup: ["Pickup details", "Στοιχεία παραλαβής"],
    time: ["Pickup time", "Ώρα παραλαβής"],
    asap: ["As soon as possible", "Το συντομότερο δυνατό"],
    today: ["Today", "Σήμερα"],
    tomorrow: ["Tomorrow", "Αύριο"],
    name: ["Name", "Όνομα"],
    phone: ["Phone number", "Τηλέφωνο"],
    note: ["Note for the kitchen (optional)", "Σημείωση για την κουζίνα (προαιρετικά)"],
    allergy: ["Food allergy? Call us on 2332 300947 before you order.", "Έχεις κάποια αλλεργία; Κάλεσέ μας στο 2332 300947 πριν παραγγείλεις."],
    place: ["Place order", "Παραγγελία"],
    // Remove this line, here and in order.html, once sendOrder() works.
    phoneStep: ["We can't receive online orders yet. After this step, call 2332 300947 to place your order.", "Δεν λαμβάνουμε ακόμα online παραγγελίες. Μετά από αυτό το βήμα, κάλεσε στο 2332 300947 για να παραγγείλεις."],
    pay: ["You pay at the shop when you pick up.", "Πληρώνεις στο κατάστημα, κατά την παραλαβή."],
    eName: ["Write your name so we know whose order it is.", "Γράψε το όνομά σου για να ξέρουμε ποιανού είναι η παραγγελία."],
    ePhone: ["Write a phone number with at least 10 digits.", "Γράψε ένα τηλέφωνο με τουλάχιστον 10 ψηφία."],
    eTime: ["That time has passed. Choose a new one.", "Αυτή η ώρα πέρασε. Διάλεξε νέα ώρα."],
    viewOrder: ["View order", "Δες την παραγγελία"],
    fries: ["Make it a meal", "Με πατάτες;"],
    extra: ["Make it funkier", "Κάν' το πιο funky"],
    topping: ["Extra toppings", "Extra υλικά"],
    leaveOut: ["Leave something out", "Χωρίς κάποιο υλικό;"],
    addFries: ["Add fries", "Πρόσθεσε πατάτες"],
    addToOrder: ["Add to order", "Προσθήκη"],
    save: ["Save", "Αποθήκευση"],
    close: ["Close", "Κλείσιμο"],
    added: ["added to your order", "προστέθηκε στην παραγγελία"],
    removed: ["removed from your order", "αφαιρέθηκε από την παραγγελία"],
    mild: ["Just a bit spicy", "Ήπια πικάντικο"],
    hot: ["Spicy", "Πικάντικο"],
    notSentTitle: ["Call us to place this order", "Κάλεσέ μας για να ολοκληρωθεί"],
    notSent: ["Your order has not been sent. Online ordering isn't connected yet, so call the shop and read out the list below.", "Η παραγγελία σου δεν έχει σταλεί. Οι online παραγγελίες δεν λειτουργούν ακόμα, οπότε κάλεσε στο κατάστημα και διάβασέ μας τη λίστα."],
    sentTitle: ["We got your order!", "Λάβαμε την παραγγελία σου!"],
    sent: ["See you at Karatasou Square 4. If anything changes, call us.", "Σε περιμένουμε στην Πλατεία Καρατάσου 4. Αν αλλάξει κάτι, κάλεσέ μας."],
    call: ["Call 2332 300947", "Κλήση 2332 300947"],
    back: ["Go back and change it", "Πίσω για αλλαγές"],
    again: ["Start a new order", "Νέα παραγγελία"],
    noteShort: ["Note", "Σημείωση"],

    account: ["Your account", "Ο λογαριασμός σου"],
    signIn: ["Sign in", "Σύνδεση"],
    createAccount: ["Create account", "Δημιουργία λογαριασμού"],
    signInOrCreate: ["Sign in or create account", "Σύνδεση ή δημιουργία λογαριασμού"],
    toCreate: ["New here? Create an account", "Πρώτη φορά; Δημιούργησε λογαριασμό"],
    toSignIn: ["Already have an account? Sign in", "Έχεις ήδη λογαριασμό; Σύνδεση"],
    openTest: ["Open the test account", "Άνοιγμα δοκιμαστικού λογαριασμού"],
    testName: ["Test Customer", "Δοκιμαστικός Πελάτης"],
    backToMenu: ["Back to the menu", "Πίσω στο μενού"],
    pointsTest: ["Points are only a test for now and can't be used at the shop yet.", "Οι πόντοι είναι προς το παρόν δοκιμαστικοί και δεν ισχύουν ακόμα στο κατάστημα."],
    testNote: ["This is a test version. Accounts are saved only in this browser, and points can't be used at the shop yet.", "Δοκιμαστική έκδοση. Οι λογαριασμοί αποθηκεύονται μόνο σε αυτόν τον browser και οι πόντοι δεν ισχύουν ακόμα στο κατάστημα."],
    perksTitle: ["Eat, collect, eat free", "Τρως, μαζεύεις, τρως δωρεάν"],
    perk1: ["Order your last meal again with one tap.", "Παράγγειλε ξανά το ίδιο με ένα άγγιγμα."],
    perk2: ["Save your burgers just the way you like them.", "Αποθήκευσε τα burgers σου όπως τα θέλεις."],
    perk3: ["Get 1 point for every euro. {d} points are a free soft drink, {b} a free burger with fries.", "Κέρδισε 1 πόντο για κάθε ευρώ. Με {d} πόντους ένα αναψυκτικό δωρεάν, με {b} ένα burger με πατάτες."],
    email: "Email",
    eEmail: ["Write your email, like maria@example.com.", "Γράψε το email σου, π.χ. maria@example.com."],
    eUnknown: ["There's no account with this email. Check it, or create an account.", "Δεν υπάρχει λογαριασμός με αυτό το email. Έλεγξέ το ή δημιούργησε λογαριασμό."],
    eTaken: ["This email already has an account. Sign in instead.", "Υπάρχει ήδη λογαριασμός με αυτό το email. Κάνε σύνδεση."],
    hello: ["Hi", "Γεια σου"],
    points: ["points", "πόντοι"],
    drink: ["Free soft drink", "Δωρεάν αναψυκτικό"],
    burger: ["Free burger with fries", "Δωρεάν burger με πατάτες"],
    toGo: ["{n} more points for your next reward.", "Ακόμα {n} πόντοι για το επόμενο δώρο."],
    ready: ["You have enough points for any reward!", "Έχεις αρκετούς πόντους για οποιοδήποτε δώρο!"],
    usePoints: ["Use your points", "Εξαργύρωσε τους πόντους σου"],
    redeem: ["Redeem", "Εξαργύρωση"],
    chooseFree: ["Choose what you want for free", "Διάλεξε τι θέλεις δωρεάν"],
    withFries: ["with fries", "με πατάτες"],
    free: ["Free", "Δωρεάν"],
    pointsUsed: ["Points used", "Χρήση πόντων"],
    pointsWon: ["Points earned", "Νέοι πόντοι"],
    pastOrders: ["Past orders", "Προηγούμενες παραγγελίες"],
    noOrders: ["No orders yet. Your next one will show up here.", "Δεν υπάρχουν παραγγελίες ακόμα. Η επόμενη θα εμφανιστεί εδώ."],
    reorder: ["Order again", "Παράγγειλε ξανά"],
    favorites: ["Your favorites", "Τα αγαπημένα σου"],
    noFavorites: ["No favorites yet. Tap Edit on a burger, make it yours and tick “Save as a favorite”.", "Δεν έχεις αγαπημένα ακόμα. Πάτα «Αλλαγές» σε ένα burger, κάν' το όπως θέλεις και διάλεξε «Αποθήκευση στα αγαπημένα»."],
    saveFavorite: ["Save as a favorite", "Αποθήκευση στα αγαπημένα"],
    remove: ["Remove", "Αφαίρεση"],
    signOut: ["Sign out", "Αποσύνδεση"],
    deleteAccount: ["Delete account", "Διαγραφή λογαριασμού"],
    deleteSure: ["Tap again to delete your account, orders and points", "Πάτα ξανά για διαγραφή λογαριασμού, παραγγελιών και πόντων"],
    earn: ["You get {n} points with this order.", "Κερδίζεις {n} πόντους με αυτή την παραγγελία."],
    earnSignIn: ["Sign in to get {n} points with this order", "Συνδέσου για να κερδίσεις {n} πόντους με αυτή την παραγγελία"],
  };

  // ---------- Helpers ----------

  const $ = (id) => document.getElementById(id);
  let lang = "en";
  const tr = (text) => (Array.isArray(text) ? text[lang === "el" ? 1 : 0] : text);
  const t = (key) => tr(WORDS[key]);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const money = (cents) => {
    const n = (cents / 100).toFixed(2);
    return lang === "el" ? n.replace(".", ",") + "€" : "€" + n;
  };
  const chili = (n) => (n ? ` <span class="chili" role="img" aria-label="${t(n > 1 ? "hot" : "mild")}">${"🌶️".repeat(n)}</span>` : "");
  const fill = (key, values) => t(key).replace(/\{(\w)\}/g, (m, k) => values[k]);
  const say = (text) => { $("live").textContent = text; };
  function stored(area, key, value) {
    try {
      if (value === undefined) return JSON.parse(area().getItem(key));
      area().setItem(key, JSON.stringify(value));
    } catch (e) { return null; }
  }
  const local = () => localStorage;
  const session = () => sessionStorage;

  // ---------- Basket: [{ id, qty, extras: [], without: [] }] ----------

  // Saved orders and favorites can be older than the menu, so drop what no longer exists.
  const cleanLines = (list) => (Array.isArray(list) ? list : [])
    .filter((l) => l && Object.hasOwn(ITEMS, l.id) && l.qty >= 1)
    .map((l) => ({
      id: l.id,
      qty: Math.min(MAX_QTY, Math.floor(l.qty)),
      extras: (l.extras || []).filter((x) => Object.hasOwn(EXTRAS, x)),
      without: (l.without || []).filter((x) => Object.hasOwn(PARTS, x)),
    }));
  let basket = cleanLines(stored(local, "fc-order"));

  const sameLine = (a, b) => a.id === b.id && a.extras.join() === b.extras.join() && a.without.join() === b.without.join();
  const unitPrice = (l) => ITEMS[l.id].price + l.extras.reduce((sum, x) => sum + EXTRAS[x].price, 0);
  const total = () => basket.reduce((sum, l) => sum + unitPrice(l) * l.qty, 0);
  const count = (id) => basket.reduce((n, l) => n + (id && l.id !== id ? 0 : l.qty), 0);

  // ---------- Account: favorites and the last order ----------

  const account = window.FCAccount;
  const favorites = () => cleanLines(account.user() ? account.user().favorites : []);
  let placed = null;   // the order just placed, while its last screen is showing

  // ---------- Rewards paid with points ----------

  const DRINKS = MENU.find((c) => c.id === "drinks").items.filter((i) => i.id !== "alpha");   // no free beer
  const REWARD_ITEMS = { drink: DRINKS, burger: BURGERS };
  const chosen = new Set();   // ids of the rewards used on this order

  // What a reward is worth here: the dearest item it covers. A burger's fries are free too.
  const rewardValue = (id) => Math.max(0, ...basket.filter((l) => REWARD_ITEMS[id].includes(ITEMS[l.id]))
    .map((l) => ITEMS[l.id].price + (l.extras.includes("fries") ? EXTRAS.fries.price : 0)));
  const chosenPoints = () => account.REWARDS.reduce((n, r) => n + (chosen.has(r.id) ? r.points : 0), 0);

  // The rewards this order can use, after the points already spent on the other ones.
  function usableRewards() {
    const u = account.user();
    if (!u) return [];
    return account.REWARDS.filter((r) => rewardValue(r.id) > 0 &&
      u.points - chosenPoints() + (chosen.has(r.id) ? r.points : 0) >= r.points);
  }
  const usedRewards = () => (placed ? placed.rewards
    : account.REWARDS.filter((r) => chosen.has(r.id)).map((r) => ({ id: r.id, value: rewardValue(r.id) })));
  const discount = () => usedRewards().reduce((n, r) => n + r.value, 0);
  const toPay = () => total() - discount();

  function addLine(line) {
    const same = basket.find((l) => sameLine(l, line));
    if (same) same.qty = Math.min(MAX_QTY, same.qty + line.qty);
    else basket.push(line);
  }

  function changeQty(line, by) {
    line.qty = Math.min(MAX_QTY, line.qty + by);
    if (line.qty < 1) basket = basket.filter((l) => l !== line);
    const name = tr(ITEMS[line.id].name);
    say(line.qty < 1 ? `${name} ${t("removed")}` : `${name}: ${line.qty}`);
    draw();
  }

  // ---------- Drawing ----------

  const stepper = (key, qty, name) => `<span class="stepper" role="group" aria-label="${name}">
    <button type="button" data-act="less" data-key="${key}" aria-label="${t("less")}: ${name}">−</button><b>${qty}</b>
    <button type="button" data-act="more" data-key="${key}" aria-label="${t("more")}: ${name}"${qty >= MAX_QTY ? " disabled" : ""}>+</button></span>`;

  function dishSide(item) {
    const n = count(item.id);
    const name = tr(item.name);
    if (!item.has && n) return stepper(item.id, n, name);
    return `<button type="button" class="add" data-act="add" data-key="${item.id}" aria-label="${t("add")}: ${name}">${t("add")}</button>
      ${item.has ? `<button type="button" class="edit" data-act="customise" data-key="${item.id}" aria-label="${t("edit")}: ${name}">${t("edit")}</button>` : ""}
      ${n ? `<span class="in-order">${n} ${t("inOrder")}</span>` : ""}`;
  }

  let cats = MENU;   // the category row: the menu, after the customer's favorites if any

  const favoriteRows = (favs, canRemove) => favs.map((f, i) => {
    const name = tr(ITEMS[f.id].name);
    return `<li class="dish"><div><h3>${name}</h3>${lineDetails(f)}<span class="price">${money(unitPrice(f))}</span></div>
      <div class="dish-side"><button type="button" class="add" data-act="fav-add" data-key="fav-${i}" aria-label="${t("add")}: ${name}">${t("add")}</button>
      ${canRemove ? `<button type="button" class="link" data-act="fav-remove" data-key="fav-${i}" aria-label="${t("remove")}: ${name}">${t("remove")}</button>` : ""}</div></li>`;
  }).join("");

  function drawMenu() {
    const favs = favorites();
    cats = favs.length ? [{ id: "favorites", name: WORDS.favorites }, ...MENU] : MENU;
    $("cats").innerHTML = cats.map((c) => `<a href="#${c.id}">${esc(tr(c.name))}</a>`).join("");
    $("menu-list").innerHTML = (favs.length ? `<section class="cat" id="favorites" tabindex="-1"><h2>${t("favorites")}</h2><ul>${favoriteRows(favs)}</ul></section>` : "") + MENU.map((c) => `<section class="cat" id="${c.id}" tabindex="-1"><h2>${esc(tr(c.name))}</h2><ul>${
      c.items.map((i) => `<li class="dish"><div><h3>${tr(i.name)}${i.size ? ` <small>${i.size}</small>` : ""}${chili(i.chili)}</h3>
        ${i.desc ? `<p>${tr(i.desc)}</p>` : ""}<span class="price">${money(i.price)}</span></div>
        <div class="dish-side" data-side="${i.id}"></div></li>`).join("")}</ul></section>`).join("");
    markCategory();
  }

  const lineDetails = (l) => [
    l.extras.map((x) => "+ " + tr(EXTRAS[x].name)).join(", "),
    l.without.map((x) => `${t("without")} ${tr(PARTS[x])}`).join(", "),
  ].filter(Boolean).map((s) => `<p>${s}</p>`).join("");

  const lineList = (tools) => `<ul class="lines">${basket.map((l, i) => {
    const name = tr(ITEMS[l.id].name);
    return `<li><div class="line-top"><span>${tools ? "" : l.qty + " × "}${name}</span><span>${money(unitPrice(l) * l.qty)}</span></div>
      ${lineDetails(l)}${tools ? `<div class="line-tools">${stepper("line-" + i, l.qty, name)}${
        ITEMS[l.id].has ? `<button type="button" class="link" data-act="edit" data-key="line-${i}" aria-label="${t("edit")}: ${name}">${t("edit")}</button>` : ""}</div>` : ""}</li>`;
  }).join("")}</ul>${usedRewards().map((r) => `<p class="line-top free"><span>${t(r.id)}</span><span>−${money(r.value)}</span></p>`).join("")}
    <p class="total"><span>${t("total")}</span><span class="price">${money(toPay())}</span></p>`;

  function draw() {
    // Redrawing replaces the buttons, so put keyboard focus back where it was.
    const on = document.activeElement;
    const { act, key } = on ? on.dataset : {};
    const area = act && (on.closest("#lines") ? $("lines") : on.closest("[data-side]"));

    if (!placed) {
      const usable = usableRewards();
      account.REWARDS.forEach((r) => { if (!usable.includes(r)) chosen.delete(r.id); });
      const focused = on && on.name === "reward" ? on.value : "";
      $("rewards").innerHTML = usable.map((r) => `<label class="opt reward"><input type="checkbox" name="reward" value="${r.id}"${chosen.has(r.id) ? " checked" : ""}>
        <span>${t(r.id)} (−${money(rewardValue(r.id))}), ${r.points} ${t("points")}</span></label>`).join("");
      const again = focused && $("rewards").querySelector(`[value="${focused}"]`);
      if (again) again.focus({ preventScroll: true });
    }
    const points = account.pointsFor(toPay());
    const testing = account.MODE === "test";
    $("earn").hidden = !points || account.MODE === "off" || (testing && !account.user());
    $("earn").innerHTML = account.user() ? fill("earn", { n: points }) + (testing ? " " + t("pointsTest") : "") : `<a href="#account">${fill("earnSignIn", { n: points })}</a>`;

    document.querySelectorAll("[data-side]").forEach((n) => { n.innerHTML = dishSide(ITEMS[n.dataset.side]); });
    $("lines").innerHTML = basket.length ? lineList(true) : `<p class="empty">${t("empty")}</p>`;
    $("checkout").hidden = !basket.length;
    $("place-total").textContent = money(toPay());
    $("basket-bar").innerHTML = `<span>${t("viewOrder")} (${count()})</span><span>${money(toPay())}</span>`;
    showBar();
    stored(local, "fc-order", basket);

    if (area && !on.isConnected) {
      const again = area.querySelector(`[data-act="${act}"][data-key="${key}"]:not(:disabled)`) ||
        (area.id === "lines" ? $("ticket-title") : area.querySelector('[data-act="more"]:not(:disabled), button:not(:disabled)'));
      if (again) again.focus({ preventScroll: true });
    }
  }

  // ---------- Opening hours and pickup times (always in shop time) ----------

  function shopMinutes() {
    const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Athens", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const get = (type) => Number(parts.find((p) => p.type === type).value);
    return get("hour") * 60 + get("minute");
  }

  function pickupTimes() {
    const now = shopMinutes();
    const last = CLOSE - SLOT;
    const open = now >= OPEN && now < CLOSE;
    const tomorrow = now + PREP > last;
    const first = tomorrow ? OPEN + PREP : Math.max(OPEN, now) + PREP;
    const list = open && !tomorrow ? [{ value: "asap", text: t("asap") }] : [];
    for (let m = Math.ceil(first / SLOT) * SLOT; m <= last; m += SLOT) {
      const clock = `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
      const day = tomorrow ? "tomorrow" : "today";
      list.push({ value: `${day} ${clock}`, text: `${t(day)} ${clock}` });
    }
    return { open, list };
  }

  // Returns false when the time the customer had chosen is no longer possible.
  function drawTimes(wanted) {
    const { open, list } = pickupTimes();
    const select = $("f-time");
    const before = wanted || select.value;
    $("open-status").textContent = t(open ? "openNow" : "closedNow");
    select.innerHTML = list.map((o) => `<option value="${o.value}">${o.text}</option>`).join("");
    const still = !before || list.some((o) => o.value === before);
    if (before && still) select.value = before;
    return still;
  }

  // ---------- Customise dialog ----------

  const dialog = $("customise");
  let editing = null;
  let draft = null;

  function openDialog(id, line) {
    editing = line || null;
    draft = line ? { ...line } : { id, qty: 1, extras: [], without: [] };
    const item = ITEMS[id];
    const box = (kind, key, label, price) => `<label class="opt"><input type="checkbox" name="${kind}" value="${key}"${draft[kind].includes(key) ? " checked" : ""}>
      <span>${label}</span>${price ? `<span>+${money(price)}</span>` : ""}</label>`;
    const extras = (group) => Object.keys(EXTRAS).filter((x) => EXTRAS[x].group === group && canAdd(item, x))
      .map((x) => box("extras", x, x === "fries" ? t("addFries") : tr(EXTRAS[x].name), EXTRAS[x].price)).join("");
    dialog.innerHTML = `<form method="dialog">
      <div class="c-head"><h2 id="c-title">${item.name}</h2><button type="button" class="c-close" data-c="close" aria-label="${t("close")}">×</button></div>
      <div class="c-body"><p>${tr(item.desc)}</p>
        ${extras("side") && `<fieldset><legend>${t("fries")}</legend>${extras("side")}</fieldset>`}
        <fieldset><legend>${t("extra")}</legend>${extras("extra")}</fieldset>
        <fieldset><legend>${t("topping")}</legend>${extras("topping")}</fieldset>
        <fieldset><legend>${t("leaveOut")}</legend><div class="two">${item.has.map((p) => box("without", p, `${t("without")} ${tr(PARTS[p])}`)).join("")}</div></fieldset>
        ${account.user() ? `<fieldset><label class="opt"><input type="checkbox" name="favorite"><span>${t("saveFavorite")}</span></label></fieldset>` : ""}
      </div>
      <div class="c-foot"><span class="stepper"><button type="button" data-c="less" aria-label="${t("less")}">−</button><b id="c-qty" aria-live="polite"></b><button type="button" data-c="more" aria-label="${t("more")}">+</button></span>
        <button type="submit" class="add" id="c-add"></button></div></form>`;
    updateDialog();
    dialog.showModal();
  }

  function updateDialog() {
    const picked = (kind) => Array.from(dialog.querySelectorAll(`[name="${kind}"]:checked`), (n) => n.value);
    draft.extras = picked("extras");
    draft.without = picked("without");
    $("c-qty").textContent = draft.qty;
    dialog.querySelector('[data-c="less"]').disabled = draft.qty <= 1;
    dialog.querySelector('[data-c="more"]').disabled = draft.qty >= MAX_QTY;
    $("c-add").textContent = `${t(editing ? "save" : "addToOrder")} ${money(unitPrice(draft) * draft.qty)}`;
  }

  dialog.addEventListener("change", updateDialog);
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) return dialog.close();   // tapped outside
    const b = e.target.closest("[data-c]");
    if (!b) return;
    if (b.dataset.c === "close") return dialog.close();
    draft.qty += b.dataset.c === "more" ? 1 : -1;
    updateDialog();
  });
  dialog.addEventListener("submit", (e) => {
    e.preventDefault();
    if (editing) {
      const same = basket.find((l) => l !== editing && sameLine(l, draft));
      if (same) {
        same.qty = Math.min(MAX_QTY, same.qty + draft.qty);
        basket = basket.filter((l) => l !== editing);
      } else Object.assign(editing, draft);
    } else addLine(draft);
    const heart = dialog.querySelector('[name="favorite"]');
    if (heart && heart.checked && !favorites().some((f) => sameLine(f, draft))) {
      account.setFavorites([...favorites(), { ...draft, qty: 1 }]);
      drawMenu();
    }
    dialog.close();
    say(`${ITEMS[draft.id].name} ${t("added")}`);
    draw();
  });

  // ---------- Buttons in the menu and the order ----------

  $("ordering").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const { act, key } = b.dataset;
    if (act === "fav-add") {
      const fav = favorites()[Number(key.slice(4))];
      addLine(fav);
      say(`${tr(ITEMS[fav.id].name)} ${t("added")}`);
      return draw();
    }
    const line = key.startsWith("line-") ? basket[Number(key.slice(5))] : basket.find((l) => l.id === key);
    if (act === "edit") return openDialog(line.id, line);
    if (act === "customise") return openDialog(key);
    if (act !== "add") return changeQty(line, act === "more" ? 1 : -1);
    addLine({ id: key, qty: 1, extras: [], without: [] });
    say(`${tr(ITEMS[key].name)} ${t("added")}`);
    draw();
  });

  // ---------- Category row and the phone "View order" bar ----------

  let tapped = null;   // the category just tapped stays marked until the customer scrolls

  function markCategory() {
    let current = cats[0].id;
    const line = $("cats").getBoundingClientRect().bottom + 40;
    const atEnd = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    for (const c of cats) if ($(c.id).getBoundingClientRect().top < line) current = c.id;
    if (atEnd) current = MENU[MENU.length - 1].id;
    if (tapped) current = tapped;
    $("cats").querySelectorAll("a").forEach((a) => {
      const on = a.hash === "#" + current;
      if (on === a.hasAttribute("aria-current")) return;
      if (!on) return a.removeAttribute("aria-current");
      a.setAttribute("aria-current", "true");
      const row = $("cats");
      row.scrollLeft = a.offsetLeft - (row.clientWidth - a.offsetWidth) / 2;
    });
  }
  function goTo(target, focus) {
    target.scrollIntoView({ block: "start" });
    focus.focus({ preventScroll: true });
  }
  $("cats").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    tapped = a.hash.slice(1);
    markCategory();
    goTo($(tapped), $(tapped));
  });
  $("basket-bar").addEventListener("click", (e) => {
    e.preventDefault();
    goTo($("ticket"), $("ticket-title"));
  });
  ["wheel", "touchmove", "keydown"].forEach((type) =>
    addEventListener(type, () => { tapped = null; }, { passive: true }));

  function showBar() {
    $("basket-bar").hidden = !basket.length || $("ticket").getBoundingClientRect().top < innerHeight - 80;
  }
  function onScroll() {
    if ($("ordering").hidden) return;
    markCategory();
    showBar();
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  // ---------- Placing the order ----------

  const form = $("checkout");
  const FIELDS = ["name", "phone", "note"];
  const problems = {};

  function showProblem(field, key) {
    problems[field] = key;
    $("e-" + field).textContent = key ? t(key) : "";
    $("f-" + field).setAttribute("aria-invalid", String(Boolean(key)));
  }
  const checks = {
    name: () => ($("f-name").value.trim() ? "" : "eName"),
    phone: () => ($("f-phone").value.replace(/\D/g, "").length >= 10 ? "" : "ePhone"),
  };

  form.addEventListener("input", (e) => {
    const field = e.target.name;
    if (problems[field]) showProblem(field, checks[field] ? checks[field]() : "");
    stored(session, "fc-pickup", Object.fromEntries(FIELDS.map((f) => [f, $("f-" + f).value])));
  });

  let sentOk = null;   // null while ordering, then the answer from sendOrder()

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    showProblem("time", drawTimes() ? "" : "eTime");
    showProblem("name", checks.name());
    showProblem("phone", checks.phone());
    const wrong = ["time", "name", "phone"].find((f) => problems[f]);
    if (wrong) return $("f-" + wrong).focus();

    const button = form.querySelector(".place");
    button.disabled = true;
    try {
      sentOk = await sendOrder({
        lines: basket, total: toPay(), discount: discount(), account: account.user() ? account.user().email : null, time: $("f-time").value,
        name: $("f-name").value.trim(), phone: $("f-phone").value.trim(), note: $("f-note").value.trim(),
      }) === true;
    } catch (err) { sentOk = false; }
    button.disabled = false;
    placed = {
      id: Date.now(), date: Date.now(), lines: basket.map((l) => ({ ...l })),
      total: toPay(), rewards: usedRewards(), spent: chosenPoints(), earned: account.pointsFor(toPay()),
    };
    if (sentOk || account.MODE === "test") account.addOrder(placed);
    showView();
    if (sentOk) stored(local, "fc-order", []);
    scrollTo({ top: 0, behavior: "instant" });
    $("done").querySelector("h2").focus({ preventScroll: true });
  });

  function drawDone() {
    const row = (key, value) => (value ? `<dt>${t(key)}</dt><dd>${esc(value)}</dd>` : "");
    $("done").innerHTML = `<h2 tabindex="-1">${t(sentOk ? "sentTitle" : "notSentTitle")}</h2>
      <p>${t(sentOk ? "sent" : "notSent")}${placed.spent && account.MODE === "test" ? " " + t("pointsTest") : ""}</p>
      <div class="done-actions"><a class="btn btn-primary" href="tel:+302332300947">${t("call")}</a>
        <button type="button" class="link" id="done-back">${t(sentOk ? "again" : "back")}</button></div>
      <div class="receipt"><dl>${row("time", $("f-time").selectedOptions[0].textContent)}${row("name", $("f-name").value.trim())}
        ${row("phone", $("f-phone").value.trim())}${row("noteShort", $("f-note").value.trim())}
        ${row("pointsUsed", placed.spent)}${account.user() ? row("pointsWon", placed.earned) : ""}</dl>${lineList(false)}</div>`;
  }

  $("done").addEventListener("click", (e) => {
    if (e.target.id !== "done-back") return;
    if (sentOk) {
      basket = [];
      chosen.clear();
    } else if (account.MODE === "test") account.undoOrder(placed);   // never sent, so not a past order
    sentOk = null;
    placed = null;
    showView();
    $("ticket").scrollIntoView({ behavior: "instant" });
    $("ticket-title").focus({ preventScroll: true });
  });

  // ---------- Account page (order.html#account) ----------

  let creating = !account.any();
  let sureDelete = false;
  const signProblems = {};

  const accountOpen = () => account.MODE !== "off" && location.hash === "#account";

  function showView() {
    const acc = accountOpen();
    $("account-view").hidden = !acc;
    $("ordering").hidden = acc || sentOk !== null;
    $("done").hidden = acc || sentOk === null;
    $("shop-line").hidden = acc;
    $("page-title").textContent = t(acc ? "account" : "title");
    drawAccount();
    if (sentOk !== null) drawDone();
    else { drawMenu(); draw(); }
  }

  function drawAccount() {
    const u = account.user();
    $("account-link").hidden = account.MODE === "off";
    $("account-label").textContent = u ? `${u.points} ${t("points")}` : t("signIn");
    $("account-link").setAttribute("aria-label", u ? `${t("account")}, ${u.points} ${t("points")}` : t("signIn"));
    $("account-button").hidden = account.MODE === "off" || accountOpen();
    $("account-button").textContent = u ? `${t("account")}: ${u.points} ${t("points")}` : t("signInOrCreate");
    if (account.MODE === "off") return;
    const testing = account.MODE === "test";
    document.querySelector(".notice").hidden = !testing;
    $("test-account").hidden = !testing || Boolean(u);
    $("signin").hidden = Boolean(u);
    $("member").hidden = !u;
    $("perk3").textContent = fill("perk3", { d: account.REWARDS[0].points, b: account.REWARDS[1].points });
    $("new-fields").hidden = !creating;
    $("signin-title").textContent = $("signin-go").textContent = t(creating ? "createAccount" : "signIn");
    $("signin-swap").textContent = t(creating ? "toSignIn" : "toCreate");
    if (!u) return;

    const next = account.REWARDS.find((r) => r.points > u.points);
    const goal = next ? next.points : u.points;
    const favs = favorites();
    const day = new Intl.DateTimeFormat(lang === "el" ? "el-GR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Athens" });
    const pastOrder = (o, i) => `<li><div><h3>${day.format(o.date)}</h3>
      ${cleanLines(o.lines).map((l) => `<p><b>${l.qty} × ${tr(ITEMS[l.id].name)}</b></p>${lineDetails(l)}`).join("")}
      <span class="price">${money(o.total)}</span></div>
      <button type="button" class="add" data-act="reorder" data-key="order-${i}">${t("reorder")}</button></li>`;
    $("member").innerHTML = `<section class="points"><h2>${t("hello")}, ${esc(u.name)}!</h2>
        <p class="score"><b>${u.points}</b> ${t("points")}</p>
        <div class="bar" aria-hidden="true"><i style="width:${Math.min(100, (u.points / goal) * 100)}%"></i></div>
        <p>${next ? fill("toGo", { n: goal - u.points }) : t("ready")}</p></section>
      <section class="redeem-list"><h2>${t("usePoints")}</h2><ul>${account.REWARDS.map((r) => `<li><div><h3>${t(r.id)}</h3><p>${r.points} ${t("points")}</p></div>
        <button type="button" class="add" data-act="redeem" data-key="${r.id}" aria-label="${t("redeem")}: ${t(r.id)}"${u.points < r.points ? " disabled" : ""}>${t("redeem")}</button></li>`).join("")}</ul></section>
      <div class="member-grid">
        <section><h2>${t("pastOrders")}</h2>${u.orders.length ? `<ul class="history">${u.orders.map(pastOrder).join("")}</ul>` : `<p class="empty">${t("noOrders")}</p>`}</section>
        <section><h2>${t("favorites")}</h2>${favs.length ? `<ul class="favs">${favoriteRows(favs, true)}</ul>` : `<p class="empty">${t("noFavorites")}</p>`}</section>
      </div>
      <p class="member-foot">${esc(u.email)}<br><button type="button" class="link" data-act="sign-out" data-key="">${t("signOut")}</button>
        <button type="button" class="link" data-act="delete" data-key="">${t(sureDelete ? "deleteSure" : "deleteAccount")}</button></p>`;
  }

  // Name and phone come from the account, unless the customer already typed others.
  function fillPickup() {
    const u = account.user();
    if (!u) return;
    if (!$("f-name").value) $("f-name").value = u.name;
    if (!$("f-phone").value) $("f-phone").value = u.phone;
  }

  function signedIn() {
    $("signin-form").reset();
    fillPickup();
    showView();
    scrollTo({ top: 0, behavior: "instant" });
    $("page-title").focus({ preventScroll: true });
  }

  function toOrder(lines, reward) {
    if (sentOk !== null) {   // leaving the last screen: that order is finished
      basket = [];
      sentOk = null;
      placed = null;
      chosen.clear();
    }
    lines.forEach(addLine);
    if (reward) chosen.add(reward);
    location.hash = "#menu";
    showView();
    goTo($("ticket"), $("ticket-title"));
  }

  // Pick the free item, then it goes straight into the order with the reward switched on.
  const redeem = $("redeem");
  function openRedeem(id) {
    const fries = id === "burger";
    redeem.innerHTML = `<div class="c-head"><h2 id="r-title">${t(id)}</h2><button type="button" class="c-close" aria-label="${t("close")}">×</button></div>
      <ul aria-label="${t("chooseFree")}">${REWARD_ITEMS[id].map((i) => `<li><button type="button" class="pick" data-item="${i.id}" data-reward="${id}">
        <span>${tr(i.name)}${fries ? ` ${t("withFries")}` : ""}</span><span><s>${money(i.price + (fries ? EXTRAS.fries.price : 0))}</s>${t("free")}</span></button></li>`).join("")}</ul>`;
    redeem.showModal();
  }
  redeem.addEventListener("click", (e) => {
    const pick = e.target.closest(".pick");
    if (pick) {
      const { item, reward } = pick.dataset;
      redeem.close();
      toOrder([{ id: item, qty: 1, extras: reward === "burger" ? ["fries"] : [], without: [] }], reward);
    } else if (e.target === redeem || e.target.closest(".c-close")) redeem.close();
  });

  $("member").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const { act, key } = b.dataset;
    const i = Number(key.split("-")[1]);
    if (act === "redeem") return openRedeem(key);
    if (act === "reorder") return toOrder(cleanLines(account.user().orders[i].lines));
    if (act === "fav-add") return toOrder([favorites()[i]]);
    if (act === "delete" && !sureDelete) {
      sureDelete = true;
      drawAccount();
      return $("member").querySelector('[data-act="delete"]').focus();
    }
    sureDelete = false;
    if (act === "fav-remove") account.setFavorites(favorites().filter((f, n) => n !== i));
    if (act === "sign-out" || act === "delete") {
      if (act === "delete") account.remove();
      else account.signOut();
      creating = !account.any();
      ["name", "phone"].forEach((f) => { $("f-" + f).value = ""; });
      stored(session, "fc-pickup", {});
    }
    showView();
    $("page-title").focus({ preventScroll: true });
  });

  function showSignProblem(field, key) {
    signProblems[field] = key;
    $("x-" + field).textContent = key ? t(key) : "";
    $("a-" + field).setAttribute("aria-invalid", String(Boolean(key)));
  }
  $("signin-swap").addEventListener("click", () => {
    creating = !creating;
    Object.keys(signProblems).forEach((f) => showSignProblem(f, ""));
    drawAccount();
    $("a-email").focus();
  });
  $("signin-form").addEventListener("input", (e) => {
    if (signProblems[e.target.name]) showSignProblem(e.target.name, "");
  });
  $("signin-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("a-email").value.trim().toLowerCase();
    const name = $("a-name").value.trim();
    const phone = $("a-phone").value.trim();
    const known = account.has(email);
    showSignProblem("email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "eEmail" : creating && known ? "eTaken" : !creating && !known ? "eUnknown" : "");
    showSignProblem("name", creating && !name ? "eName" : "");
    showSignProblem("phone", creating && phone.replace(/\D/g, "").length < 10 ? "ePhone" : "");
    const wrong = ["email", "name", "phone"].find((f) => signProblems[f]);
    if (wrong) return $("a-" + wrong).focus();
    if (creating) account.create(email, name, phone);
    else account.signIn(email);
    signedIn();
  });

  // Test mode only: a made-up customer with enough points for both rewards.
  $("test-account").addEventListener("click", () => {
    const line = (id, qty, extras = [], without = []) => ({ id, qty, extras, without });
    const order = (daysAgo, ...lines) => {
      const sum = lines.reduce((n, l) => n + unitPrice(l) * l.qty, 0);
      const date = Date.now() - daysAgo * 86400000;
      return { id: date, date, lines, total: sum, rewards: [], spent: 0, earned: account.pointsFor(sum) };
    };
    const mine = line("dirty-cow", 1, ["fries", "xbacon"], ["onions"]);
    account.openTest({
      email: "test@example.com", name: t("testName"), phone: "0000000000", points: 150,
      orders: [
        order(4, mine, line("choc-shake", 1)),
        order(12, line("funky-chick", 2, ["fries"]), line("coke", 2)),
        order(27, line("truffle-trouble", 1), line("dirty-fries", 1), line("alpha", 1)),
      ],
      favorites: [mine, line("funky-cheese", 1, ["xpatty", "tjalapenos"], ["pickles"])],
    });
    signedIn();
  });

  let wasAccount = accountOpen();
  addEventListener("hashchange", () => {
    if (accountOpen() === wasAccount) return;
    wasAccount = accountOpen();
    sureDelete = false;
    showView();
    if (wasAccount) {
      scrollTo({ top: 0, behavior: "instant" });
      $("page-title").focus({ preventScroll: true });
    }
  });

  // ---------- Language (shared with the main site) ----------

  const langBtn = document.querySelector(".lang-toggle");

  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = t("pageTitle");
    document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = t(n.dataset.t); });
    $("cats").setAttribute("aria-label", t("cats"));
    langBtn.setAttribute("aria-label", t("lang"));
    langBtn.querySelectorAll("[data-lang]").forEach((s) => s.classList.toggle("active", s.dataset.lang === lang));
    drawTimes();
    showView();
    Object.keys(signProblems).forEach((f) => showSignProblem(f, signProblems[f]));
    Object.keys(problems).forEach((f) => showProblem(f, problems[f]));
    try { localStorage.setItem("fc-lang", lang); } catch (e) {}
  }
  langBtn.addEventListener("click", () => setLang(lang === "el" ? "en" : "el"));

  // ---------- Start ----------

  const pickup = stored(session, "fc-pickup") || {};
  FIELDS.forEach((f) => { if (typeof pickup[f] === "string") $("f-" + f).value = pickup[f]; });

  fillPickup();
  $("rewards").addEventListener("change", (e) => {
    if (e.target.checked) chosen.add(e.target.value);
    else chosen.delete(e.target.value);
    draw();
  });

  let first = null;
  try { first = localStorage.getItem("fc-lang"); } catch (e) {}
  setLang(first === "el" || first === "en" ? first : (navigator.language || "").startsWith("el") ? "el" : "en");

  // Keep the list of times fresh while the page stays open.
  setInterval(() => {
    if (document.activeElement !== $("f-time") && $("done").hidden && !drawTimes()) showProblem("time", "eTime");
  }, 60000);
})();
