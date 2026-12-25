// Funky Cow — customer accounts for the order page.
//
// NOT CONNECTED YET. MODE decides what customers see:
//   "off"   no account link at all (also remove the Sign in link in index.html).
//   "test"  accounts work, but everything is saved only in the customer's own browser, there is
//           no real sign-in check, and the page says that points don't count yet.
//   "on"    for when there is a back end.
// With a back end, replace the localStorage reads and writes below. Points must then be
// counted by the server, because anything kept in the browser can be changed by the customer.

window.FCAccount = (function () {
  const MODE = "test";
  const REWARDS = [                                   // cheapest first
    { id: "drink", points: 30 },                      // one soft drink
    { id: "burger", points: 100 },                    // one burger with fries
  ];
  const pointsFor = (cents) => Math.floor(cents / 100);   // 1 point for each whole euro paid

  const KEY = "fc-accounts";
  let data = { current: null, users: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && saved.users) data = saved;
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) {} };
  const has = (email) => Object.hasOwn(data.users, email);
  const user = () => (MODE !== "off" && data.current && has(data.current) ? data.users[data.current] : null);

  // Every change goes through here, so there is one place to call a server from.
  function update(change) {
    const u = user();
    if (!u) return;
    change(u);
    save();
  }

  return {
    MODE, REWARDS, pointsFor, user, has,
    any: () => Object.keys(data.users).length > 0,
    create(email, name, phone) {
      data.users[email] = { email, name, phone, points: 0, orders: [], favorites: [] };
      data.current = email;
      save();
    },
    signIn(email) { data.current = email; save(); },
    signOut() { data.current = null; save(); },
    remove() { delete data.users[data.current]; data.current = null; save(); },
    // A sample customer for showing the page. Opening it again puts the samples back.
    openTest(sample) { data.users[sample.email] = sample; data.current = sample.email; save(); },
    addOrder(order) {
      update((u) => {
        u.orders.unshift(order);
        u.points += order.earned - order.spent;
      });
    },
    undoOrder(order) {
      update((u) => {
        u.orders = u.orders.filter((o) => o.id !== order.id);
        u.points -= order.earned - order.spent;
      });
    },
    setFavorites(list) { update((u) => { u.favorites = list; }); },
  };
})();
