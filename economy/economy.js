// ===== STATE =====
let state = {
  vc: 5000,
  vcash: 0.00,
  xp: 200,
  xpMax: 1000,
  level: 1,
  rank: 'Bronze',
  selectedMethod: null,
  transactions: []
};

const RANKS = [
  { level: 1, name: 'Bronze', min: 0 },
  { level: 2, name: 'Silver', min: 5 },
  { level: 3, name: 'Gold', min: 10 },
  { level: 4, name: 'Platinum', min: 20 },
  { level: 5, name: 'Diamond', min: 35 },
  { level: 6, name: 'Legend', min: 50 }
];

// ===== UPDATE UI =====
function updateUI() {
  document.getElementById('vcBalance').textContent = state.vc.toLocaleString();
  document.getElementById('vcashBalance').textContent = state.vcash.toFixed(2);
  document.getElementById('vcDisplay').textContent = state.vc.toLocaleString() + ' VC';
  document.getElementById('vcashDisplay').textContent = '$' + state.vcash.toFixed(2);
  document.getElementById('playerLevel').textContent = state.level;
  document.getElementById('playerRank').textContent = state.rank;
  document.getElementById('xpVal').textContent = state.xp;
  document.getElementById('xpBar').style.width = ((state.xp / state.xpMax) * 100) + '%';
}

// ===== LEVEL UP CHECK =====
function checkLevel() {
  for (let i = RANKS.length - 1; i >= 0; i--) {
    if (state.level >= RANKS[i].level) {
      state.rank = RANKS[i].name;
      break;
    }
  }
}

// ===== ADD TRANSACTION =====
function addTransaction(label, amount, type) {
  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  state.transactions.unshift({ label, amount, type, time });
  renderHistory();
}

// ===== RENDER HISTORY =====
function renderHistory() {
  const list = document.getElementById('historyList');
  if (state.transactions.length === 0) {
    list.innerHTML = '<p class="empty-history">No transactions yet. Start playing to earn! ⚡</p>';
    return;
  }
  list.innerHTML = state.transactions.map(t => `
    <div class="history-item ${t.type}">
      <div>
        <div class="history-label">${t.label}</div>
        <div class="history-time">${t.time}</div>
      </div>
      <div class="history-amount ${t.type}">${t.amount}</div>
    </div>
  `).join('');
}

// ===== EARN COINS =====
function earnCoins(amount, source) {
  state.vc += amount;
  state.xp += Math.floor(amount / 10);

  if (state.xp >= state.xpMax) {
    state.xp = state.xp - state.xpMax;
    state.level += 1;
    state.xpMax = Math.floor(state.xpMax * 1.5);
    checkLevel();
    alert(`🎉 LEVEL UP! You are now Level ${state.level} — ${state.rank}!`);
  }

  addTransaction('+ ' + source, '+' + amount.toLocaleString() + ' VC', 'earn');
  updateUI();
}

// ===== SPEND COINS =====
function spendCoins(amount, item) {
  if (state.vc < amount) {
    alert('❌ Not enough VELOCITY Coins! Earn more by playing matches.');
    return;
  }
  state.vc -= amount;
  addTransaction('- ' + item, '-' + amount.toLocaleString() + ' VC', 'spend');
  updateUI();
  alert(`✅ ${item} purchased successfully!`);
}

// ===== CONVERT COINS =====
document.getElementById('convertAmount').addEventListener('input', function () {
  const vc = parseInt(this.value) || 0;
  const cash = (vc / 1000).toFixed(2);
  document.getElementById('convertResult').textContent = '$' + cash + ' V$';
});

function convertCoins() {
  const amount = parseInt(document.getElementById('convertAmount').value);
  const msg = document.getElementById('convertMsg');

  if (!amount || amount < 1000) {
    msg.style.color = '#ff5252';
    msg.textContent = '⚠️ Minimum conversion is 1,000 VC.';
    return;
  }

  if (state.vc < amount) {
    msg.style.color = '#ff5252';
    msg.textContent = '⚠️ You do not have enough VELOCITY Coins.';
    return;
  }

  const cash = amount / 1000;
  state.vc -= amount;
  state.vcash += cash;

  msg.style.color = '#00e676';
  msg.textContent = `✅ Converted ${amount.toLocaleString()} VC → $${cash.toFixed(2)} V$ successfully!`;

  addTransaction('Converted VC → V$', '+$' + cash.toFixed(2), 'withdraw');
  document.getElementById('convertAmount').value = '';
  document.getElementById('convertResult').textContent = '$0.00 V$';
  updateUI();
}

// ===== SELECT WITHDRAW METHOD =====
function selectMethod(method) {
  state.selectedMethod = method;
  document.querySelectorAll('.method-card').forEach(c => c.classList.remove('selected'));
  event.currentTarget.classList.add('selected');
}

// ===== WITHDRAW =====
function withdrawCash() {
  const amount = parseFloat(document.getElementById('withdrawAmount').value);
  const msg = document.getElementById('withdrawMsg');

  if (!state.selectedMethod) {
    msg.style.color = '#ff5252';
    msg.textContent = '⚠️ Please select a withdrawal method first.';
    return;
  }

  if (!amount || amount < 5) {
    msg.style.color = '#ff5252';
    msg.textContent = '⚠️ Minimum withdrawal is $5.00 V$.';
    return;
  }

  if (state.vcash < amount) {
    msg.style.color = '#ff5252';
    msg.textContent = '⚠️ Insufficient VELOCITY Cash balance.';
    return;
  }

  state.vcash -= amount;
  msg.style.color = '#00e676';
  msg.textContent = `✅ $${amount.toFixed(2)} withdrawal via ${state.selectedMethod} is being processed!`;

  addTransaction('Withdrawal via ' + state.selectedMethod, '-$' + amount.toFixed(2), 'withdraw');
  document.getElementById('withdrawAmount').value = '';
  updateUI();
}

// ===== INIT =====
updateUI();