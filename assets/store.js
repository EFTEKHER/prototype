/* ============================================================
   EPS Onboarding — mock data store (localStorage-backed)
   Simulates persistence across the whole onboarding journey.
   ============================================================ */
const EPS = (() => {
  const KEY = 'eps_onboarding_v1';

  const STAGES = [
    { id: 'pending',  label: 'Pending Review', pill: 'pill-pending'  },
    { id: 'sales',    label: 'Sales Review',   pill: 'pill-sales'    },
    { id: 'payment',  label: 'Awaiting Payment', pill: 'pill-payment' },
    { id: 'ops',      label: 'Operations Review', pill: 'pill-ops'   },
    { id: 'onboard',  label: 'Onboarding',     pill: 'pill-onboard'  },
    { id: 'live',     label: 'Live',           pill: 'pill-live'     },
    { id: 'rejected', label: 'Rejected',       pill: 'pill-rejected' },
  ];

  const seed = () => ({
    merchants: [
      demo('Rima Fashion House', 'rima.fashion@gmail.com', '01712345678', 'live',    'Retail / Apparel',   85000, true),
      demo('TechNest BD Ltd',    'accounts@technest.com.bd','01819988776','onboard', 'Electronics',        120000, true),
      demo('Green Grocer',       'hello@greengrocer.bd',   '01911002233', 'ops',     'Grocery / FMCG',      45000, true),
      demo('Padma Travels',      'info@padmatravels.com',  '01677889900', 'payment', 'Travel & Tourism',    60000, false),
      demo('Dhaka Diner',        'owner@dhakadiner.com',   '01533221100', 'sales',   'Food & Beverage',     30000, false),
      demo('BookBazaar',         'support@bookbazaar.bd',  '01744556677', 'pending', 'E-commerce / Books',  0,     false),
      // --- additional demo data across every stage ---
      demo('Nabila Lifestyle',   'hi@nabilalifestyle.com', '01810011223', 'live',    'Beauty & Cosmetics',  95000, true),
      demo('Sundarban Handicraft','sales@sundarbanbd.com', '01922113344', 'onboard', 'Handicrafts',         55000, true),
      demo('Agro Fresh Ltd',     'info@agrofresh.com.bd',  '01633445566', 'ops',     'Agriculture / FMCG',  70000, true),
      demo('CityRide Rentals',   'book@cityride.com.bd',   '01744556699', 'payment', 'Car Rental',          40000, false),
      demo('EduSpark Academy',   'admin@eduspark.edu.bd',  '01555667788', 'sales',   'Education',           25000, false),
      demo('Chittagong Mart',    'help@ctgmart.com',       '01366778899', 'pending', 'E-commerce / Retail',  0,     false),
      demo('QuickPharma BD',     'ops@quickpharma.com.bd', '01877889911', 'pending', 'Pharmacy',             0,     false),
      demo('Zaman Electronics',  'zaman.elec@gmail.com',   '01988990022', 'rejected','Electronics',         50000, false, 'Trade license copy was expired — please re-upload a valid document.'),
    ],
    session: null,
    staff: null,
    notifications: [
      note('email', 'rima.fashion@gmail.com', 'Welcome to EPS — you are live!', 'Your merchant portal is ready. Portal ID: EPS41022 · merchant.eps.com.bd', 1),
      note('sms',   '01677889900', 'EPS Payment Link', 'Dear Padma Travels, please pay ৳60,000 onboarding fee: pay.eps.com.bd/x9f2', 2),
      note('email', 'accounts@technest.com.bd', 'Operations approved — onboarding in progress', 'Good news! Your application cleared operations review.', 1),
      note('email', 'zaman.elec@gmail.com', 'Action needed — your EPS application', 'Your application needs revision. Reason: Trade license copy was expired. Please log in to update and resubmit.', 1),
      note('sms',   '01633445566', 'EPS Payment Link', 'Dear Agro Fresh Ltd, please pay ৳70,000 onboarding fee: pay.eps.com.bd/a7g3', 3),
    ],
  });

  function note(channel, to, subject, body, daysBack) {
    return { id: 'N' + Math.floor(100000 + Math.random() * 899999), channel, to, subject, body, at: daysAgo(daysBack || 0) };
  }

  function demo(name, email, mobile, stage, category, amount, paid, rejectReason) {
    const idx = STAGES.findIndex(s => s.id === stage);
    const history = buildHistory(stage === 'rejected' ? 'ops' : stage, paid);
    if (stage === 'rejected') history.unshift({ text: 'Application rejected — ' + rejectReason, at: daysAgo(1) });
    return {
      id: 'M' + Math.floor(100000 + Math.random() * 899999),
      businessName: name, email, mobile, category,
      contactName: name.split(' ')[0] + ' Rahman',
      tradeLicense: 'TRAD/DSCC/' + Math.floor(100000 + Math.random() * 899999),
      tin: Math.floor(100000000000 + Math.random() * 899999999999).toString(),
      address: 'House ' + (Math.floor(Math.random()*80)+1) + ', Road ' + (Math.floor(Math.random()*20)+1) + ', Dhaka',
      website: 'https://' + name.toLowerCase().replace(/[^a-z]/g,'') + '.com',
      monthlyVolume: (Math.floor(Math.random()*40)+10) + ' Lakh BDT',
      bankName: 'BRAC Bank', bankAccount: '20' + Math.floor(1000000000 + Math.random()*8999999999),
      stage, payable: amount, paid,
      submittedAt: daysAgo(idx + 2),
      docs: ['Trade License.pdf', 'TIN Certificate.pdf', 'NID (Owner).pdf', 'Bank Statement.pdf'],
      history,
      notes: [], rejectReason: rejectReason || null,
      loginId: 'MID' + Math.floor(10000 + Math.random() * 89999),
      password: 'demo1234',
      credentials: stage === 'live' ? { portalId: 'EPS' + Math.floor(10000+Math.random()*89999), sent: true } : null,
    };
  }

  function buildHistory(stage, paid) {
    const order = ['pending','sales','payment','ops','onboard','live'];
    const upto = order.indexOf(stage);
    const map = {
      pending:  ['Application submitted', 'Documents received — awaiting sales review'],
      sales:    ['Sales team assigned', 'Merchant contacted for additional details'],
      payment:  ['Onboarding fee payment link sent', paid ? 'Payment received & verified' : 'Awaiting merchant payment'],
      ops:      ['Operations compliance check started', 'KYC & documents verified'],
      onboard:  ['Cleared for onboarding', 'Merchant account being provisioned'],
      live:     ['Portal credentials issued', 'Merchant is live on EPS gateway'],
    };
    const h = [];
    for (let i = 0; i <= (upto < 0 ? 0 : upto); i++) {
      const s = order[i];
      map[s].forEach((t, j) => h.push({ text: t, at: daysAgo((upto - i) + (j ? 0 : .3)) }));
    }
    return h.reverse();
  }

  function daysAgo(n) {
    const d = new Date(); d.setDate(d.getDate() - Math.round(n));
    return d.toISOString();
  }

  // ---- persistence ----
  let state;
  function save(s) { if (s) state = s; localStorage.setItem(KEY, JSON.stringify(state)); }
  function load() {
    try { const raw = localStorage.getItem(KEY); if (raw) { state = JSON.parse(raw); return state; } }
    catch (e) {}
    state = seed(); save(); return state;
  }
  load();
  function reset() { localStorage.removeItem(KEY); load(); }

  // ---- api ----
  return {
    STAGES,
    stage: (id) => STAGES.find(s => s.id === id),
    all: () => state.merchants,
    get: (id) => state.merchants.find(m => m.id === id),
    session: () => state.session,
    setSession: (s) => { state.session = s; save(); },

    // Merchant login: match by loginId OR email, then password.
    login: (identifier, password) => {
      const id = (identifier || '').trim().toLowerCase();
      const m = state.merchants.find(x =>
        (x.loginId && x.loginId.toLowerCase() === id) || (x.email && x.email.toLowerCase() === id));
      return (m && m.password === password) ? m : null;
    },

    // ---- cross-tab synchronization ----
    // Fires cb whenever ANOTHER tab/portal mutates the shared store (localStorage
    // 'storage' events only fire in other documents), after refreshing local state.
    onChange: (cb) => {
      window.addEventListener('storage', (e) => { if (e.key === KEY) { load(); cb(); } });
    },

    // A fully-populated demo merchant (submitted, ready to walk through the pipeline).
    createDemoMerchant: () => {
      const n = Math.floor(1000 + Math.random() * 8999);
      const m = {
        id: 'M' + Math.floor(100000 + Math.random() * 899999),
        businessName: 'Demo Merchant #' + n, email: 'demo' + n + '@eps.com.bd', mobile: '017' + (10000000 + n),
        category: 'Retail / Apparel', contactName: 'Demo Owner', tradeLicense: 'TRAD/DSCC/' + (500000 + n),
        tin: '77' + (1000000000 + n), address: 'House ' + n % 90 + ', Road 3, Banani, Dhaka',
        website: 'https://demo-merchant.example', monthlyVolume: '20–50 Lakh BDT',
        bankName: 'BRAC Bank', bankAccount: '2099' + (100000000 + n),
        stage: 'pending', payable: 0, paid: false, submittedAt: new Date().toISOString(),
        docs: ['Trade License.pdf', 'TIN Certificate.pdf', 'NID (Owner).pdf', 'Bank Statement.pdf'],
        history: [{ text: 'Onboarding information & documents submitted (demo)', at: new Date().toISOString() }],
        notes: [], rejectReason: null, isDemo: true,
        loginId: 'MID' + (10000 + n), password: 'demo1234', credentials: null,
      };
      state.merchants.unshift(m); save();
      return m;
    },

    // ---- staff auth ----
    staff: () => state.staff,
    setStaff: (s) => { state.staff = s; save(); },
    clearStaff: () => { state.staff = null; save(); },

    // ---- notifications (mock email / SMS outbox) ----
    notifications: () => state.notifications || [],
    notify: (channel, to, subject, body) => {
      state.notifications = state.notifications || [];
      state.notifications.unshift({ id: 'N' + Math.floor(100000 + Math.random() * 899999), channel, to, subject, body, at: new Date().toISOString() });
      save();
    },

    // Merchant self-registration -> returns generated credentials
    register: ({ businessName, email, mobile }) => {
      const m = {
        id: 'M' + Math.floor(100000 + Math.random() * 899999),
        businessName: businessName || 'New Merchant',
        email, mobile, category: '', contactName: '',
        stage: 'pending', payable: 0, paid: false,
        submittedAt: new Date().toISOString(),
        docs: [], history: [{ text: 'Account created via OTP verification', at: new Date().toISOString() }],
        notes: [], credentials: null, onboarded: false, rejectReason: null,
        loginId: 'MID' + Math.floor(10000 + Math.random() * 89999),
        password: 'Eps@' + Math.floor(1000 + Math.random() * 8999),
      };
      state.merchants.unshift(m); save();
      EPS.notify('email', email, 'Your EPS merchant login credentials',
        `Welcome to EPS! User ID: ${m.loginId} · Password: ${m.password} · Login: merchant.eps.com.bd/login`);
      return m;
    },

    submitOnboarding: (id, data) => {
      const m = EPS.get(id); if (!m) return;
      Object.assign(m, data, { stage: 'pending' });
      m.history.unshift({ text: 'Onboarding information & documents submitted', at: new Date().toISOString() });
      save();
    },

    advance: (id, toStage, note) => {
      const m = EPS.get(id); if (!m) return;
      m.stage = toStage;
      if (toStage !== 'rejected') m.rejectReason = null;
      if (note) m.history.unshift({ text: note, at: new Date().toISOString() });
      if (toStage === 'live' && !m.credentials)
        m.credentials = { portalId: 'EPS' + Math.floor(10000 + Math.random() * 89999), sent: true };
      // merchant-facing notifications per stage
      const msg = {
        ops:     ['Application update — under operations review', 'Your payment is verified and your application is now with our operations team.'],
        onboard: ['Application approved — onboarding started', 'Great news! You cleared all reviews. We are provisioning your account.'],
        live:    ['You are live on EPS!', `Portal ID: ${m.credentials ? m.credentials.portalId : ''} · Login at merchant.eps.com.bd`],
      }[toStage];
      if (msg) EPS.notify('email', m.email, msg[0], msg[1]);
      save();
    },

    reject: (id, reason) => {
      const m = EPS.get(id); if (!m) return;
      m.stage = 'rejected'; m.rejectReason = reason || 'Did not meet onboarding requirements';
      m.history.unshift({ text: `Application rejected — ${m.rejectReason}`, at: new Date().toISOString() });
      EPS.notify('email', m.email, 'Action needed — your EPS application',
        `Your application needs revision. Reason: ${m.rejectReason}. Please log in to update and resubmit.`);
      save();
    },
    resubmit: (id, data) => {
      const m = EPS.get(id); if (!m) return;
      Object.assign(m, data || {}, { stage: 'pending', rejectReason: null });
      m.history.unshift({ text: 'Merchant revised & resubmitted the application', at: new Date().toISOString() });
      save();
    },

    sendPaymentLink: (id, amount) => {
      const m = EPS.get(id); if (!m) return;
      m.payable = amount; m.stage = 'payment';
      m.history.unshift({ text: `Payment link sent — payable ৳${Number(amount).toLocaleString()}`, at: new Date().toISOString() });
      EPS.notify('email', m.email, 'EPS onboarding fee — payment link', `Please pay ${money(amount)} to continue: pay.eps.com.bd/${id.slice(1,5)}`);
      EPS.notify('sms', m.mobile, 'EPS Payment Link', `EPS: pay ${money(amount)} onboarding fee here pay.eps.com.bd/${id.slice(1,5)}`);
      save();
    },
    markPaid: (id) => {
      const m = EPS.get(id); if (!m) return;
      m.paid = true;
      m.history.unshift({ text: 'Payment received & verified by sales', at: new Date().toISOString() });
      save();
    },
    addNote: (id, text) => {
      const m = EPS.get(id); if (!m) return;
      m.notes.unshift({ text, at: new Date().toISOString() }); save();
    },
    reset,
  };
})();

/* shared formatting helpers */
function fmtDate(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
}
function fmtDateTime(iso) {
  const d = new Date(iso);
  return d.toLocaleString('en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
}
function money(n) { return '৳' + Number(n || 0).toLocaleString('en-BD'); }
