// ===== MATCH STATE =====
let match = {
  homeGoals: 0,
  awayGoals: 0,
  minute: 0,
  maxMinutes: 90,
  half: 1,
  running: false,
  timer: null,
  weather: 'clear',
  weatherLabel: '☀️ Clear',
  homeName: 'VELOCITY FC',
  awayName: 'RIVAL FC',
  difficulty: 'medium',
  duration: 5,
  homeShots: 0,
  awayShots: 0,
  homePossession: 50,
  awayPossession: 50,
  homeYellow: 0,
  awayYellow: 0,
  commentary: [],
  vcEarned: 0
};

// ===== COMMENTARY LINES =====
const COMMENTARY = {
  pass: [
    '⚡ Crisp pass forward — building pressure!',
    '🎯 Excellent distribution from midfield.',
    '👟 Quick one-two — the crowd loves it!',
    '📐 That pass splits the defence open!',
    '🔄 Patient build-up play continues...'
  ],
  dribble: [
    '🕺 Silky dribble past one defender!',
    '💨 He\'s gone! Burning pace on the flanks!',
    '🎩 Skill move! The defender is on the floor!',
    '⚡ Rapid footwork — impossible to stop!',
    '🔥 Nutmeg! The crowd goes wild!'
  ],
  shoot: [
    '🎯 Powerful strike — just over the bar!',
    '💥 SAVED! What a stop by the keeper!',
    '🧱 Blocked! Last ditch defending!',
    '🎯 Curling shot — wide of the post!',
    '💨 Thunderbolt — straight at the keeper!'
  ],
  tackle: [
    '🦶 Crunching tackle — wins it cleanly!',
    '💪 Strong challenge wins possession!',
    '🛡️ Brilliant interception!',
    '🔒 Solid defending — nowhere to go!',
    '⚔️ Tough but fair — ref waves play on!'
  ],
  press: [
    '💨 High press forces an error!',
    '🏃 Pressing high — keeper under pressure!',
    '⚡ Swarming the ball — opponent panics!',
    '🔥 Intensity is high — press is working!',
    '💥 Pressing trap sprung — turnover!'
  ],
  special: [
    '⭐ SPECIAL MOVE ACTIVATED!',
    '🌟 Signature skill — the crowd erupts!',
    '👑 Only a legend pulls that off!',
    '🔥 Unbelievable — what a player!',
    '⚡ That\'s why they call him special!'
  ],
  goal: [
    '⚽ GOOOOOAL! VELOCITY FC STRIKE!',
    '🔥 INCREDIBLE GOAL! THE NET BULGES!',
    '💥 WHAT A FINISH! ABSOLUTE SCREAMER!',
    '👑 THAT IS WORLD CLASS! GOOOOOAL!',
    '🏆 THE KEEPER HAD NO CHANCE! GOAL!'
  ],
  awayGoal: [
    '😱 THEY\'VE EQUALISED! AWAY GOAL!',
    '💔 Defensive error — they punish it!',
    '⚠️ GOAL! The away side breaks through!',
    '😤 Poor defending — they\'ve scored!',
    '🔴 AWAY GOAL! Back to square one!'
  ]
};

// ===== WEATHER SELECTION =====
function selectWeather(el, label, val) {
  document.querySelectorAll('.weather-opt').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  match.weather = val;
  match.weatherLabel = label;
}

// ===== START MATCH =====
function startMatch() {
  match.homeName = document.getElementById('homeTeamName').value || 'VELOCITY FC';
  match.awayName = document.getElementById('awayTeamName').value || 'RIVAL FC';
  match.difficulty = document.getElementById('difficulty').value;
  match.duration = parseInt(document.getElementById('matchDuration').value);
  match.homeGoals = 0;
  match.awayGoals = 0;
  match.minute = 0;
  match.half = 1;
  match.homeShots = 0;
  match.awayShots = 0;
  match.homeYellow = 0;
  match.awayYellow = 0;
  match.commentary = [];
  match.vcEarned = 0;
  match.maxMinutes = 90;

  // Update UI names
  document.getElementById('homeScoreName').textContent = match.homeName;
  document.getElementById('awayScoreName').textContent = match.awayName;
  document.getElementById('weatherDisplay').textContent = match.weatherLabel;
  updateScore();

  showScreen('matchScreen');
  addCommentary(`⚽ KICK OFF! ${match.homeName} vs ${match.awayName} — Let's go!`, 'goal');
  moveBallToCenter();
  startMatchTimer();
}

// ===== MATCH TIMER =====
function startMatchTimer() {
  match.running = true;
  const speed = match.duration === 2 ? 1400 : match.duration === 5 ? 3400 : 6700;

  match.timer = setInterval(() => {
    match.minute++;
    updateTimeDisplay();

    // Auto events
    autoEvent();

    // Halftime
    if (match.minute === 45 && match.half === 1) {
      clearInterval(match.timer);
      match.running = false;
      setTimeout(showHalfTime, 800);
      return;
    }

    // Full time
    if (match.minute >= match.maxMinutes) {
      clearInterval(match.timer);
      match.running = false;
      setTimeout(showFullTime, 800);
    }
  }, speed);
}

// ===== AUTO EVENTS =====
function autoEvent() {
  const diff = { easy: 0.08, medium: 0.14, hard: 0.20, legend: 0.28 };
  const awayChance = diff[match.difficulty] || 0.14;
  const homeChance = 0.12;
  const rand = Math.random();

  // Weather effects
  const weatherPenalty = match.weather === 'rain' ? 0.85 :
                         match.weather === 'snow' ? 0.75 :
                         match.weather === 'wind' ? 0.80 : 1;

  // Random goal
  if (rand < homeChance * weatherPenalty) {
    scoreGoal('home');
  } else if (rand < homeChance * weatherPenalty + awayChance * weatherPenalty) {
    scoreGoal('away');
  }

  // Random yellow card
  if (Math.random() < 0.04) {
    const team = Math.random() < 0.5 ? 'home' : 'away';
    addYellowCard(team);
  }

  // Random movement
  if (match.minute % 3 === 0) movePlayers();
}

// ===== PLAYER ACTION (Button Clicks) =====
function playerAction(action) {
  if (!match.running) return;

  const lines = COMMENTARY[action];
  const line = lines[Math.floor(Math.random() * lines.length)];
  const type = action === 'shoot' ? 'danger' : action === 'tackle' ? 'save' : '';
  addCommentary(line, type);
  moveBall();
  movePlayers();

  // Chance of scoring on shoot
  if (action === 'shoot') {
    match.homeShots++;
    if (Math.random() < 0.35) {
      setTimeout(() => scoreGoal('home'), 600);
    }
  }

  // Chance of winning ball on tackle/press
  if (action === 'tackle' || action === 'press') {
    if (Math.random() < 0.15) {
      setTimeout(() => scoreGoal('away'), 1000);
    }
  }
}

// ===== SCORE GOAL =====
function scoreGoal(team) {
  if (team === 'home') {
    match.homeGoals++;
    match.homeShots++;
    const lines = COMMENTARY.goal;
    addCommentary(lines[Math.floor(Math.random() * lines.length)], 'goal');
    addEventBadge(`⚽ GOAL! ${match.minute}' — ${match.homeName}`, 'goal');
    match.vcEarned += 300;
  } else {
    match.awayGoals++;
    match.awayShots++;
    const lines = COMMENTARY.awayGoal;
    addCommentary(lines[Math.floor(Math.random() * lines.length)], 'danger');
    addEventBadge(`⚽ ${match.minute}' — ${match.awayName}`, 'yellow');
  }
  updateScore();
  triggerGoalFlash(team);
}

// ===== YELLOW CARD =====
function addYellowCard(team) {
  if (team === 'home') {
    match.homeYellow++;
    addCommentary(`🟨 Yellow card for ${match.homeName}!`);
    addEventBadge(`🟨 ${match.minute}' — ${match.homeName}`, 'yellow');
  } else {
    match.awayYellow++;
    addCommentary(`🟨 Yellow card for ${match.awayName}!`);
    addEventBadge(`🟨 ${match.minute}' — ${match.awayName}`, 'yellow');
  }
}

// ===== UPDATE SCORE =====
function updateScore() {
  document.getElementById('homeGoals').textContent = match.homeGoals;
  document.getElementById('awayGoals').textContent = match.awayGoals;
}

// ===== UPDATE TIME =====
function updateTimeDisplay() {
  const mins = match.minute.toString().padStart(2, '0');
  document.getElementById('matchTimeDisplay').textContent = `${mins}:00`;
  document.getElementById('matchStatus').textContent =
    match.half === 1 ? '1ST HALF' : '2ND HALF';
}

// ===== COMMENTARY =====
function addCommentary(text, type = '') {
  const feed = document.getElementById('commentaryFeed');
  const line = document.createElement('div');
  line.className = `commentary-line ${type}`;
  line.textContent = `${match.minute}' — ${text}`;
  feed.insertBefore(line, feed.firstChild);
  match.commentary.push(text);
  if (feed.children.length > 20) feed.removeChild(feed.lastChild);
}

// ===== EVENT BADGE =====
function addEventBadge(text, type) {
  const panel = document.getElementById('eventsPanel');
  const badge = document.createElement('div');
  badge.className = `event-badge ${type}`;
  badge.textContent = text;
  panel.insertBefore(badge, panel.firstChild);
}

// ===== MOVE BALL =====
function moveBall() {
  const ball = document.getElementById('ball');
  const x = 10 + Math.random() * 80;
  const y = 5 + Math.random() * 85;
  ball.style.left = x + '%';
  ball.style.top = y + '%';
}

function moveBallToCenter() {
  const ball = document.getElementById('ball');
  ball.style.left = '49%';
  ball.style.top = '47%';
}

// ===== MOVE PLAYERS =====
function movePlayers() {
  const homePlayers = ['hp1','hp2','hp3','hp4','hp5','hp6','hp7','hp8','hp9'];
  const awayPlayers = ['ap1','ap2','ap3','ap4'];

  homePlayers.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const baseX = parseFloat(el.style.left);
      const baseY = parseFloat(el.style.top);
      el.style.left = Math.max(5, Math.min(90, baseX + (Math.random() * 10 - 5))) + '%';
      el.style.top = Math.max(5, Math.min(90, baseY + (Math.random() * 10 - 5))) + '%';
    }
  });

  awayPlayers.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const baseX = parseFloat(el.style.left);
      const baseY = parseFloat(el.style.top);
      el.style.left = Math.max(5, Math.min(90, baseX + (Math.random() * 10 - 5))) + '%';
      el.style.top = Math.max(5, Math.min(90, baseY + (Math.random() * 10 - 5))) + '%';
    }
  });
}

// ===== GOAL FLASH =====
function triggerGoalFlash(team) {
  const pitch = document.getElementById('pitchContainer');
  pitch.style.boxShadow = team === 'home'
    ? '0 0 40px rgba(245,197,24,0.8)'
    : '0 0 40px rgba(255,82,82,0.8)';
  setTimeout(() => pitch.style.boxShadow = 'none', 1000);
}

// ===== HALFTIME =====
function showHalfTime() {
  document.getElementById('htHomeScore').textContent = match.homeGoals;
  document.getElementById('htAwayScore').textContent = match.awayGoals;
  document.getElementById('htHomeName').textContent = match.homeName;
  document.getElementById('htAwayName').textContent = match.awayName;

  document.getElementById('htStats').innerHTML = `
    <div class="ht-stat-row">
      <span>${match.homeShots}</span>
      <span class="ht-stat-label">Shots</span>
      <span>${match.awayShots}</span>
    </div>
    <div class="ht-stat-row">
      <span>${match.homeYellow} 🟨</span>
      <span class="ht-stat-label">Yellow Cards</span>
      <span>${match.awayYellow} 🟨</span>
    </div>
  `;
  showScreen('halfTimeScreen');
}

// ===== START 2ND HALF =====
function startSecondHalf() {
  match.half = 2;
  match.minute = 45;
  showScreen('matchScreen');
  addCommentary('⚡ 2ND HALF UNDERWAY! Can they hold on?', 'goal');
  moveBallToCenter();
  startMatchTimer();
}

// ===== FULL TIME =====
function showFullTime() {
  const h = match.homeGoals;
  const a = match.awayGoals;

  let title, titleClass;
  if (h > a) { title = '🏆 VICTORY!'; titleClass = 'win'; match.vcEarned += 500; }
  else if (h === a) { title = '🤝 DRAW'; titleClass = 'draw'; match.vcEarned += 150; }
  else { title = '😤 DEFEAT'; titleClass = 'loss'; match.vcEarned += 50; }

  document.getElementById('ftTitle').textContent = title;
  document.getElementById('ftTitle').className = `ft-title ${titleClass}`;
  document.getElementById('ftHomeName').textContent = match.homeName;
  document.getElementById('ftAwayName').textContent = match.awayName;
  document.getElementById('ftHomeGoals').textContent = h;
  document.getElementById('ftAwayGoals').textContent = a;

  document.getElementById('ftReward').innerHTML =
    `⚡ You earned <strong>🪙 ${match.vcEarned.toLocaleString()} VELOCITY COINS</strong> this match!`;

  document.getElementById('ftStats').innerHTML = `
    <div class="ft-stat-row"><span>${match.homeName}</span><span class="ht-stat-label">Team</span><span>${match.awayName}</span></div>
    <div class="ft-stat-row"><span>${match.homeShots}</span><span class="ht-stat-label">Total Shots</span><span>${match.awayShots}</span></div>
    <div class="ft-stat-row"><span>${match.homeYellow} 🟨</span><span class="ht-stat-label">Yellow Cards</span><span>${match.awayYellow} 🟨</span></div>
    <div class="ft-stat-row"><span>${match.homeGoals}</span><span class="ht-stat-label">Goals</span><span>${match.awayGoals}</span></div>
  `;

  showScreen('fullTimeScreen');
}

// ===== SCREENS =====
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
}

function playAgain() { showScreen('preMatchScreen'); }
function goHome() { window.location.href = '../index.html'; }