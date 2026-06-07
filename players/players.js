// ===== PLAYER DATABASE =====
const PLAYERS = [
  // LEGENDS
  { id: 1, name: 'El Proyectil', pos: 'ST', nation: 'Argentina', rating: 99, rarity: 'Legend', avatar: '🐐', pace: 96, shooting: 99, passing: 87, dribbling: 98, defending: 30, physical: 78, price: 50000, traits: ['Finesse Shot', 'Speed Dribbler', 'Goat Mentality', 'Free Kick Master'] },
  { id: 2, name: 'Le Roi', pos: 'ST', nation: 'France', rating: 98, rarity: 'Legend', avatar: '👑', pace: 99, shooting: 97, passing: 86, dribbling: 95, defending: 28, physical: 88, price: 48000, traits: ['Aerial Threat', 'Power Shot', 'Clinical Finisher', 'Champion Mentality'] },
  { id: 3, name: 'Jaguar', pos: 'LW', nation: 'Brazil', rating: 97, rarity: 'Legend', avatar: '🐆', pace: 99, shooting: 91, passing: 88, dribbling: 99, defending: 35, physical: 72, price: 45000, traits: ['Speed Burst', 'Skill Moves Pro', 'Samba Dribbler', 'Nutmeg King'] },
  { id: 4, name: 'Super Eagle', pos: 'CAM', nation: 'Nigeria', rating: 96, rarity: 'Legend', avatar: '🦅', pace: 88, shooting: 90, passing: 94, dribbling: 97, defending: 40, physical: 70, price: 42000, traits: ['Rabona Expert', 'No Look Pass', 'Street Maestro', 'Fan Favourite'] },
  { id: 5, name: 'El Fenomeno', pos: 'ST', nation: 'Brazil', rating: 97, rarity: 'Legend', avatar: '⚡', pace: 95, shooting: 98, passing: 80, dribbling: 96, defending: 22, physical: 85, price: 44000, traits: ['Unstoppable', 'Power Dribbler', 'Clinical', 'Crowd Pleaser'] },

  // GOLD PLAYERS
  { id: 6, name: 'Volta King', pos: 'ST', nation: 'France', rating: 92, rarity: 'Gold', avatar: '🔱', pace: 94, shooting: 93, passing: 80, dribbling: 88, defending: 25, physical: 86, price: 12000, traits: ['Power Shot', 'Aerial Threat'] },
  { id: 7, name: 'El Matador', pos: 'ST', nation: 'Argentina', rating: 91, rarity: 'Gold', avatar: '🦁', pace: 86, shooting: 94, passing: 78, dribbling: 85, defending: 30, physical: 88, price: 11000, traits: ['Clinical Finisher', 'Strong Foot'] },
  { id: 8, name: 'The Wall', pos: 'CB', nation: 'England', rating: 90, rarity: 'Gold', avatar: '🧱', pace: 72, shooting: 45, passing: 68, dribbling: 55, defending: 95, physical: 94, price: 9500, traits: ['Aerial Duel', 'Slide Tackle Pro'] },
  { id: 9, name: 'Maestro', pos: 'CM', nation: 'Spain', rating: 91, rarity: 'Gold', avatar: '🎯', pace: 78, shooting: 80, passing: 96, dribbling: 88, defending: 72, physical: 74, price: 10500, traits: ['Visionary Pass', 'Long Shot'] },
  { id: 10, name: 'Black Star', pos: 'LW', nation: 'Ghana', rating: 89, rarity: 'Gold', avatar: '⭐', pace: 96, shooting: 84, passing: 80, dribbling: 91, defending: 38, physical: 70, price: 8500, traits: ['Speed Burst', 'Tricky Dribbler'] },
  { id: 11, name: 'Teranga Lion', pos: 'ST', nation: 'Senegal', rating: 90, rarity: 'Gold', avatar: '🦁', pace: 88, shooting: 89, passing: 74, dribbling: 83, defending: 30, physical: 93, price: 9000, traits: ['Physical Beast', 'Powerful Header'] },
  { id: 12, name: 'Der Bomber', pos: 'ST', nation: 'Germany', rating: 89, rarity: 'Gold', avatar: '💣', pace: 80, shooting: 95, passing: 72, dribbling: 78, defending: 28, physical: 88, price: 8800, traits: ['Long Shot', 'Power Shot'] },
  { id: 13, name: 'El Mago', pos: 'CAM', nation: 'Spain', rating: 88, rarity: 'Gold', avatar: '🪄', pace: 82, shooting: 84, passing: 93, dribbling: 92, defending: 45, physical: 65, price: 8000, traits: ['No Look Pass', 'Finesse Shot'] },
  { id: 14, name: 'Iron Fist', pos: 'GK', nation: 'Germany', rating: 92, rarity: 'Gold', avatar: '🧤', pace: 52, shooting: 20, passing: 65, dribbling: 30, defending: 96, physical: 84, price: 10000, traits: ['Penalty Saver', 'Sweeper Keeper'] },
  { id: 15, name: 'Samba Feet', pos: 'RW', nation: 'Brazil', rating: 88, rarity: 'Gold', avatar: '🕺', pace: 95, shooting: 82, passing: 83, dribbling: 94, defending: 32, physical: 68, price: 8200, traits: ['Skill Moves Pro', 'Speed Burst'] },

  // SILVER PLAYERS
  { id: 16, name: 'Rising Star', pos: 'ST', nation: 'England', rating: 80, rarity: 'Silver', avatar: '🌟', pace: 88, shooting: 82, passing: 70, dribbling: 78, defending: 25, physical: 76, price: 3000, traits: ['Clinical Finisher'] },
  { id: 17, name: 'Midfield Beast', pos: 'CDM', nation: 'Nigeria', rating: 79, rarity: 'Silver', avatar: '💪', pace: 74, shooting: 60, passing: 76, dribbling: 70, defending: 88, physical: 90, price: 2800, traits: ['Tackle Machine'] },
  { id: 18, name: 'Speedy Winger', pos: 'LW', nation: 'France', rating: 78, rarity: 'Silver', avatar: '💨', pace: 96, shooting: 72, passing: 74, dribbling: 82, defending: 30, physical: 65, price: 2500, traits: ['Speed Burst'] },
  { id: 19, name: 'Rock Solid', pos: 'CB', nation: 'Brazil', rating: 77, rarity: 'Silver', avatar: '🪨', pace: 68, shooting: 40, passing: 62, dribbling: 52, defending: 86, physical: 88, price: 2200, traits: ['Aerial Duel'] },
  { id: 20, name: 'The Assist King', pos: 'RB', nation: 'Spain', rating: 79, rarity: 'Silver', avatar: '🎁', pace: 82, shooting: 62, passing: 85, dribbling: 76, defending: 80, physical: 74, price: 2600, traits: ['Overlap Run'] },
  { id: 21, name: 'Dead Ball Spec', pos: 'CM', nation: 'Portugal', rating: 78, rarity: 'Silver', avatar: '🎱', pace: 72, shooting: 82, passing: 84, dribbling: 78, defending: 60, physical: 70, price: 2700, traits: ['Free Kick Master'] },
  { id: 22, name: 'Safe Hands', pos: 'GK', nation: 'Senegal', rating: 76, rarity: 'Silver', avatar: '🙌', pace: 48, shooting: 15, passing: 58, dribbling: 25, defending: 85, physical: 78, price: 2000, traits: ['Shot Stopper'] },

  // BRONZE PLAYERS
  { id: 23, name: 'Young Lion', pos: 'ST', nation: 'Ghana', rating: 65, rarity: 'Bronze', avatar: '🐾', pace: 80, shooting: 66, passing: 58, dribbling: 68, defending: 20, physical: 70, price: 500, traits: ['Potential Star'] },
  { id: 24, name: 'Rookie GK', pos: 'GK', nation: 'Nigeria', rating: 62, rarity: 'Bronze', avatar: '🥅', pace: 42, shooting: 10, passing: 50, dribbling: 20, defending: 70, physical: 68, price: 400, traits: ['Brave Keeper'] },
  { id: 25, name: 'Street Runner', pos: 'LB', nation: 'Brazil', rating: 64, rarity: 'Bronze', avatar: '🏃', pace: 85, shooting: 48, passing: 62, dribbling: 70, defending: 65, physical: 68, price: 450, traits: ['Overlap Run'] },
  { id: 26, name: 'Tough Tackler', pos: 'CDM', nation: 'England', rating: 63, rarity: 'Bronze', avatar: '🦶', pace: 65, shooting: 45, passing: 58, dribbling: 54, defending: 75, physical: 80, price: 420, traits: ['Tackle Machine'] },
  { id: 27, name: 'Academy Ace', pos: 'CAM', nation: 'Argentina', rating: 66, rarity: 'Bronze', avatar: '🌱', pace: 72, shooting: 65, passing: 70, dribbling: 72, defending: 30, physical: 60, price: 550, traits: ['Potential Star'] },
];

// ===== STATE =====
let currentPlayer = null;
let vcBalance = 5000;

// ===== STAT BAR COLORS =====
function statColor(val) {
  if (val >= 90) return '#00e676';
  if (val >= 75) return '#f5c518';
  if (val >= 60) return '#ff9800';
  return '#ff5252';
}

// ===== RENDER PLAYER CARD =====
function renderCard(p) {
  return `
    <div class="player-card ${p.rarity}" onclick="openModal(${p.id})">
      <div class="card-rarity">${p.rarity}</div>
      <span class="card-avatar">${p.avatar}</span>
      <div class="card-rating">${p.rating}</div>
      <div class="card-name">${p.name}</div>
      <div class="card-pos-nation">${p.pos} · ${p.nation}</div>
      <div class="card-stats">
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.pace)}">${p.pace}</span>
          <span class="mini-stat-lbl">PAC</span>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.shooting)}">${p.shooting}</span>
          <span class="mini-stat-lbl">SHO</span>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.passing)}">${p.passing}</span>
          <span class="mini-stat-lbl">PAS</span>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.dribbling)}">${p.dribbling}</span>
          <span class="mini-stat-lbl">DRI</span>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.defending)}">${p.defending}</span>
          <span class="mini-stat-lbl">DEF</span>
        </div>
        <div class="mini-stat">
          <span class="mini-stat-val" style="color:${statColor(p.physical)}">${p.physical}</span>
          <span class="mini-stat-lbl">PHY</span>
        </div>
      </div>
      <div class="card-price">🪙 ${p.price.toLocaleString()} VC</div>
    </div>
  `;
}

// ===== FILTER & SORT =====
function filterPlayers() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const pos = document.getElementById('posFilter').value;
  const rarity = document.getElementById('rarityFilter').value;
  const sort = document.getElementById('sortFilter').value;
  const nation = document.getElementById('nationFilter').value;

  let filtered = PLAYERS.filter(p => {
    return (
      p.name.toLowerCase().includes(search) &&
      (pos === 'all' || p.pos === pos) &&
      (rarity === 'all' || p.rarity === rarity) &&
      (nation === 'all' || p.nation === nation)
    );
  });

  filtered.sort((a, b) => b[sort] - a[sort]);

  renderGrid(filtered);
  updateStats(filtered);
}

// ===== RENDER GRID =====
function renderGrid(players) {
  const grid = document.getElementById('playerGrid');
  if (players.length === 0) {
    grid.innerHTML = '<p style="color:#666;text-align:center;padding:60px;grid-column:1/-1">No players found. Try different filters.</p>';
    return;
  }
  grid.innerHTML = players.map(renderCard).join('');
}

// ===== UPDATE STATS BAR =====
function updateStats(players) {
  document.getElementById('totalCount').textContent = players.length;
  document.getElementById('legendCount').textContent = players.filter(p => p.rarity === 'Legend').length;
  document.getElementById('goldCount').textContent = players.filter(p => p.rarity === 'Gold').length;
  const avg = players.length ? Math.round(players.reduce((s, p) => s + p.rating, 0) / players.length) : 0;
  document.getElementById('avgRating').textContent = avg;
}

// ===== OPEN MODAL =====
function openModal(id) {
  currentPlayer = PLAYERS.find(p => p.id === id);
  const p = currentPlayer;

  document.getElementById('modalAvatar').textContent = p.avatar;
  document.getElementById('modalRarity').textContent = p.rarity;
  document.getElementById('modalRarity').style.color =
    p.rarity === 'Legend' ? 'var(--legend)' :
    p.rarity === 'Gold' ? 'var(--gold)' :
    p.rarity === 'Silver' ? 'var(--silver)' : 'var(--bronze)';
  document.getElementById('modalName').textContent = p.name;
  document.getElementById('modalMeta').textContent = `${p.pos} · ${p.nation} · Overall: ${p.rating}`;
  document.getElementById('modalPrice').textContent = `🪙 ${p.price.toLocaleString()} VC`;

  const stats = ['pace','shooting','passing','dribbling','defending','physical'];
  const labels = ['Pace','Shooting','Passing','Dribbling','Defending','Physical'];

  document.getElementById('modalStats').innerHTML = stats.map((s, i) => `
    <div class="modal-stat-row">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <span class="modal-stat-label">${labels[i]}</span>
        <span class="modal-stat-val" style="color:${statColor(p[s])}">${p[s]}</span>
      </div>
      <div class="modal-stat-bar-wrap">
        <div class="modal-stat-bar" style="width:${p[s]}%;background:${statColor(p[s])}"></div>
      </div>
    </div>
  `).join('');

  document.getElementById('modalTraits').innerHTML = p.traits.map(t =>
    `<span class="trait-tag">✦ ${t}</span>`
  ).join('');

  document.getElementById('signBtn').textContent = `⚡ Sign for 🪙 ${p.price.toLocaleString()} VC`;
  document.getElementById('modalOverlay').classList.add('open');
}

// ===== CLOSE MODAL =====
function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  currentPlayer = null;
}

// ===== SIGN PLAYER =====
function signPlayer() {
  if (!currentPlayer) return;
  if (vcBalance < currentPlayer.price) {
    alert(`❌ Not enough VELOCITY Coins!\nYou need 🪙 ${currentPlayer.price.toLocaleString()} VC\nYou have 🪙 ${vcBalance.toLocaleString()} VC`);
    return;
  }
  vcBalance -= currentPlayer.price;
  alert(`✅ ${currentPlayer.name} signed successfully!\nRemaining balance: 🪙 ${vcBalance.toLocaleString()} VC`);
  closeModal();
}

// ===== INIT =====
filterPlayers();