// --- Web Audio Synth for Seotda Sounds ---
class SeotdaSoundSynth {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.masterVolume = 0.7;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Korean Hwatu Card Slap Sound ("착!")
  playHwatuSlap() {
    if (!this.enabled) return;
    this.init();
    
    // Slapping sound combines a low frequency punch and high frequency friction noise
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.3 * this.masterVolume, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);

    // Friction snap (White Noise envelope)
    const bufferSize = this.ctx.sampleRate * 0.05; // 50ms noise
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    
    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = 'highpass';
    noiseFilter.frequency.setValueAtTime(1000, this.ctx.currentTime);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.25 * this.masterVolume, this.ctx.currentTime);
    noiseGain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.ctx.destination);
    
    noise.start();
    noise.stop(this.ctx.currentTime + 0.05);
  }

  playChipSound() {
    if (!this.enabled) return;
    this.init();
    
    // Quick metallic clinks
    const freqs = [2100, 2900];
    freqs.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.015);
      
      gain.gain.setValueAtTime(0.07 * this.masterVolume, this.ctx.currentTime + idx * 0.015);
      gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.015 + 0.06);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.015);
      osc.stop(this.ctx.currentTime + idx * 0.015 + 0.06);
    });
  }

  playWinMelody() {
    if (!this.enabled) return;
    this.init();
    // Oriental pentatonic arpeggio (C, D, E, G, A)
    const notes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.08);
      
      gain.gain.setValueAtTime(0.12 * this.masterVolume, this.ctx.currentTime + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + idx * 0.08 + 0.2);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(this.ctx.currentTime + idx * 0.08);
      osc.stop(this.ctx.currentTime + idx * 0.08 + 0.2);
    });
  }
}

const seotdaSounds = new SeotdaSoundSynth();

// --- 20 Hwatu Cards (1 to 10 months, 2 cards each) ---
const HWATU_CARDS = [
  // 1월 (January)
  { month: 1, type: 'gwang', name: '1광', desc: '송학 광', color: '#c0392b' },
  { month: 1, type: 'dan', name: '홍단', desc: '송학 피', color: '#e74c3c' },
  // 2월 (February)
  { month: 2, type: 'yeol', name: '2열', desc: '매화 조류', color: '#9b59b6' },
  { month: 2, type: 'dan', name: '홍단', desc: '매화 피', color: '#8e44ad' },
  // 3월 (March)
  { month: 3, type: 'gwang', name: '3광', desc: '벚꽃 광', color: '#ff7675' },
  { month: 3, type: 'dan', name: '홍단', desc: '벚꽃 피', color: '#ff7675' },
  // 4월 (April)
  { month: 4, type: 'yeol', name: '4열', desc: '등나무 조류', color: '#2ecc71' },
  { month: 4, type: 'pi', name: '4피', desc: '등나무 피', color: '#27ae60' },
  // 5월 (May)
  { month: 5, type: 'yeol', name: '5열', desc: '창포 다리', color: '#1abc9c' },
  { month: 5, type: 'pi', name: '5피', desc: '창포 피', color: '#16a085' },
  // 6월 (June)
  { month: 6, type: 'yeol', name: '6열', desc: '모란 꽃', color: '#fd79a8' },
  { month: 6, type: 'dan', name: '초단', desc: '모란 피', color: '#e84393' },
  // 7월 (July)
  { month: 7, type: 'yeol', name: '7열', desc: '홍싸리 멧돼지', color: '#d35400' },
  { month: 7, type: 'dan', name: '초단', desc: '홍싸리 피', color: '#e67e22' },
  // 8월 (August)
  { month: 8, type: 'gwang', name: '8광', desc: '공산 광', color: '#f1c40f' },
  { month: 8, type: 'yeol', name: '8열', desc: '공산 기러기', color: '#f39c12' },
  // 9월 (September)
  { month: 9, type: 'yeol', name: '9열', desc: '국화 국배', color: '#ffeaa7' },
  { month: 9, type: 'dan', name: '초단', desc: '국화 피', color: '#ffeaa7' },
  // 10월 (October)
  { month: 10, type: 'yeol', name: '10열', desc: '단풍 사슴', color: '#e17055' },
  { month: 10, type: 'pi', name: '10피', desc: '단풍 피', color: '#d63031' }
];

// --- Seotda Jokbo Rule Analyzer ---
class JokboEvaluator {
  // Returns: { score: Number, name: String, desc: String }
  static evaluate(card1, card2) {
    const m1 = card1.month;
    const m2 = card2.month;
    const t1 = card1.type;
    const t2 = card2.type;

    // Sort months for easier checking
    const minM = Math.min(m1, m2);
    const maxM = Math.max(m1, m2);

    // 1. 광땡 (Gwangtta)
    if (t1 === 'gwang' && t2 === 'gwang') {
      if (minM === 3 && maxM === 8) {
        return { score: 1000, name: "삼팔광땡 (3·8광땡)", desc: "천하무적 최고의 족보!" };
      }
      if (minM === 1 && maxM === 8) {
        return { score: 990, name: "일팔광땡 (1·8광땡)", desc: "강력한 3대 광땡" };
      }
      if (minM === 1 && maxM === 3) {
        return { score: 980, name: "일삼광땡 (1·3광땡)", desc: "강력한 3대 광땡" };
      }
    }

    // 2. 땡 (Ddae)
    if (m1 === m2) {
      const ddaeScore = 800 + m1 * 10;
      const ddaeName = m1 === 10 ? "장땡" : `${m1}땡`;
      return { score: ddaeScore, name: ddaeName, desc: "같은 월 2장" };
    }

    // 3. 중간 족보들
    if (minM === 1 && maxM === 2) {
      return { score: 700, name: "알리", desc: "1월 + 2월 조합" };
    }
    if (minM === 1 && maxM === 4) {
      return { score: 690, name: "독사", desc: "1월 + 4월 조합" };
    }
    if (minM === 1 && maxM === 9) {
      return { score: 680, name: "구삐", desc: "1월 + 9월 조합" };
    }
    if (minM === 4 && maxM === 9) {
      return { score: 670, name: "구핀", desc: "4월 + 9월 조합" };
    }
    if (minM === 4 && maxM === 10) {
      return { score: 660, name: "장사", desc: "4월 + 10월 조합" };
    }
    if (minM === 1 && maxM === 10) {
      return { score: 650, name: "장삥", desc: "1월 + 10월 조합" };
    }

    // 4. 특수 패 (땡잡이, 암행어사, 구사, 사사)
    // 땡잡이 (3광 + 7열끗)
    if ((m1 === 3 && t1 === 'gwang' && m2 === 7 && t2 === 'yeol') ||
        (m2 === 3 && t2 === 'gwang' && m1 === 7 && t1 === 'yeol')) {
      return { score: 0, special: 'daejabi', name: "땡잡이", desc: "1~9땡 저격용 패 (없으면 망통)" };
    }

    // 암행어사 (4열끗 + 7열끗)
    if ((m1 === 4 && t1 === 'yeol' && m2 === 7 && t2 === 'yeol') ||
        (m2 === 4 && t2 === 'yeol' && m1 === 7 && t1 === 'yeol')) {
      return { score: 10, special: 'amhaeng', name: "암행어사", desc: "18, 13광땡 저격용 패 (없으면 1끗)" };
    }

    // 구사 (4 + 9)
    if (minM === 4 && maxM === 9) {
      return { score: 30, special: 'gusa', name: "구사", desc: "상대 최고 패가 9끗 이하일 시 재경기" };
    }

    // 5. 일반 끗 (Kkud)
    const sum = (m1 + m2) % 10;
    const score = 100 + sum * 10;
    if (sum === 9) {
      return { score: score, name: "갑오 (9끗)", desc: "일반 끗 중 가장 강한 9끗" };
    }
    if (sum === 0) {
      return { score: score, name: "망통 (0끗)", desc: "가장 약한 끗" };
    }
    return { score: score, name: `${sum}끗`, desc: `합의 일의 자리가 ${sum}` };
  }
}

// --- Player State Representation ---
class Player {
  constructor(id, name, chips, isCPU = true, profile = 'balanced') {
    this.id = id;
    this.name = name;
    this.chips = chips;
    this.isCPU = isCPU;
    this.profile = profile; // 'tight', 'aggressive', 'balanced'
    
    this.cards = [];
    this.currentBet = 0;
    this.status = 'active'; // 'active', 'folded', 'allin', 'out'
    this.handJokbo = null;
  }

  resetForHand() {
    this.cards = [];
    this.currentBet = 0;
    this.status = this.chips > 0 ? 'active' : 'out';
    this.handJokbo = null;
  }
}

// --- Seotda Game Engine ---
class SeotdaGame {
  constructor() {
    this.players = [
      new Player(0, "본인(YOU)", 10000, false),
      new Player(1, "마담", 10000, true, 'tight'),
      new Player(2, "광수", 10000, true, 'aggressive'),
      new Player(3, "최부장", 10000, true, 'balanced')
    ];
    this.deck = [];
    this.pot = 0;
    this.currentBetLimit = 0;
    this.activePlayerIdx = 0;
    this.dealerIdx = 0;
    
    this.entryBet = 500;
    this.playersActedThisRound = 0;
    this.isRematchActive = false; // Gusa or Sasa rollover pot

    this.initEvents();
    this.startNewHand();
  }

  initEvents() {
    // Sound toggle
    const soundBtn = document.getElementById('btn-sound-toggle');
    soundBtn.addEventListener('click', () => {
      seotdaSounds.enabled = !seotdaSounds.enabled;
      soundBtn.classList.toggle('active');
      soundBtn.innerText = seotdaSounds.enabled ? '🔊 소리: ON' : '🔇 소리: OFF';
    });

    // Guide Modal
    const guideModal = document.getElementById('guide-modal');
    document.getElementById('btn-show-guide').addEventListener('click', () => {
      guideModal.classList.add('active');
    });
    document.getElementById('btn-close-guide').addEventListener('click', () => {
      guideModal.classList.remove('active');
    });

    // Reset game fully
    document.getElementById('btn-restart-game').addEventListener('click', () => {
      this.players.forEach(p => p.chips = 10000);
      this.dealerIdx = 0;
      this.isRematchActive = false;
      this.pot = 0;
      this.addLog("섯다 대전을 처음부터 다시 시작합니다!");
      this.startNewHand();
    });

    // Betting Actions Click listeners
    document.getElementById('btn-die').addEventListener('click', () => this.handlePlayerAction('die'));
    document.getElementById('btn-check').addEventListener('click', () => this.handlePlayerAction('check'));
    document.getElementById('btn-call').addEventListener('click', () => this.handlePlayerAction('call'));
    document.getElementById('btn-half').addEventListener('click', () => this.handlePlayerAction('half'));
    document.getElementById('btn-ddadang').addEventListener('click', () => this.handlePlayerAction('ddadang'));
    document.getElementById('btn-allin').addEventListener('click', () => this.handlePlayerAction('allin'));

    // Next hand modal
    document.getElementById('btn-next-hand').addEventListener('click', () => {
      document.getElementById('result-modal').classList.remove('active');
      if (!this.isRematchActive) {
        this.dealerIdx = (this.dealerIdx + 1) % this.players.length;
      }
      this.startNewHand();
    });
  }

  addLog(msg, type = 'system') {
    const box = document.getElementById('log-box');
    const item = document.createElement('div');
    item.className = `log-item ${type}`;
    item.innerText = msg;
    box.appendChild(item);
    box.scrollTop = box.scrollHeight;
  }

  createDeck() {
    this.deck = [...HWATU_CARDS];
  }

  shuffleDeck() {
    for (let i = this.deck.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.deck[i], this.deck[j]] = [this.deck[j], this.deck[i]];
    }
  }

  startNewHand() {
    this.addLog("--- 화투장을 분배합니다 ---", 'system');

    // Clean player card views
    this.players.forEach(p => {
      const holder = document.getElementById(p.id === 0 ? 'cards-player' : `cards-cpu-${p.id}`);
      if (holder) holder.innerHTML = '';
      p.resetForHand();
    });

    // Carry over pot if rematch was active
    if (!this.isRematchActive) {
      this.pot = 0;
    } else {
      this.addLog(`[재경기] 이전 판돈 ${this.pot}냥이 누적 이월되었습니다!`, 'win');
    }

    this.currentBetLimit = 0;
    this.playersActedThisRound = 0;

    // Check bankrolls
    const activePlayers = this.players.filter(p => p.chips > 0);
    if (activePlayers.length < 2) {
      this.addLog("파산자가 많아 게임을 지속할 수 없습니다! 처음부터 버튼을 눌러주세요.", 'win');
      return;
    }

    // Collect Entry bet
    this.players.forEach(p => {
      if (p.status === 'active') {
        const actual = Math.min(p.chips, this.entryBet);
        p.chips -= actual;
        this.pot += actual;
        this.addLog(`${p.name}: 기본 판돈 ${actual}냥 지불`);
      }
    });

    // Shuffle and Deal
    this.createDeck();
    this.shuffleDeck();

    let dealDelay = 100;
    for (let round = 0; round < 2; round++) {
      this.players.forEach(p => {
        if (p.status === 'active') {
          setTimeout(() => {
            const card = this.deck.pop();
            p.cards.push(card);
            this.renderPlayerCards(p);
            seotdaSounds.playHwatuSlap();
          }, dealDelay);
          dealDelay += 150;
        }
      });
    }

    // Hand Actions start
    setTimeout(() => {
      this.activePlayerIdx = (this.dealerIdx + 1) % this.players.length;
      this.ensureActivePlayer();

      this.updateUI();
      this.runTurnCycle();
    }, dealDelay + 200);
  }

  renderPlayerCards(player) {
    const holder = document.getElementById(player.id === 0 ? 'cards-player' : `cards-cpu-${player.id}`);
    if (!holder) return;

    holder.innerHTML = '';
    player.cards.forEach(card => {
      const cardEl = document.createElement('div');
      cardEl.className = 'hwatu-card dealt';
      
      // Traditional Drawing using SVG / Vector representations inside
      const typeText = card.type === 'gwang' ? '光' : card.type.toUpperCase();
      const typeClass = `type-${card.type}`;
      
      cardEl.innerHTML = `
        <div class="card-face card-back"></div>
        <div class="card-face card-front">
          <div class="hwatu-art">
            <span class="month-tag">${card.month}월</span>
            <span style="font-size: 14px; margin-top: 10px; color:${card.color}">✿</span>
            <span class="type-badge ${typeClass}">${typeText}</span>
          </div>
        </div>
      `;

      if (!player.isCPU) {
        cardEl.classList.add('reveal');
      }
      holder.appendChild(cardEl);
    });
  }

  ensureActivePlayer() {
    let loops = 0;
    while (this.players[this.activePlayerIdx].status !== 'active' && loops < 10) {
      this.activePlayerIdx = (this.activePlayerIdx + 1) % this.players.length;
      loops++;
    }
  }

  updateUI() {
    // Pot Display
    document.getElementById('pot-amount').innerText = `${this.pot}냥`;

    // Players info update
    this.players.forEach(p => {
      const seat = document.getElementById(p.id === 0 ? 'seat-player' : `seat-cpu-${p.id}`);
      document.getElementById(p.id === 0 ? 'chips-player' : `chips-${p.id}`).innerText = `${p.chips}냥`;
      document.getElementById(p.id === 0 ? 'bet-player' : `bet-${p.id}`).innerText = `베팅: ${p.currentBet}냥`;

      const badge = document.getElementById(p.id === 0 ? 'status-player' : `status-${p.id}`);
      badge.innerText = p.status.toUpperCase();
      badge.className = 'badge';
      if (p.status === 'folded') {
        badge.innerText = "다이";
        badge.classList.add('die');
      } else if (p.status === 'allin') {
        badge.innerText = "올인";
        badge.classList.add('allin');
      }

      seat.classList.remove('active-turn');
      if (p.id === this.activePlayerIdx && p.status === 'active') {
        seat.classList.add('active-turn');
      }
    });

    // Play controls
    const user = this.players[0];
    const isUserTurn = (this.activePlayerIdx === 0 && user.status === 'active');

    const btnDie = document.getElementById('btn-die');
    const btnCheck = document.getElementById('btn-check');
    const btnCall = document.getElementById('btn-call');
    const btnHalf = document.getElementById('btn-half');
    const btnDdadang = document.getElementById('btn-ddadang');
    const btnAllin = document.getElementById('btn-allin');

    if (isUserTurn) {
      btnDie.disabled = false;
      btnAllin.disabled = false;

      const callAmt = this.currentBetLimit - user.currentBet;
      if (callAmt === 0) {
        btnCheck.disabled = false;
        btnCall.disabled = true;
      } else {
        btnCheck.disabled = true;
        btnCall.disabled = false;
        btnCall.innerText = `콜 (${callAmt}냥)`;
      }

      // Half & Ddadang limits
      const halfAmt = Math.floor(this.pot / 2);
      btnHalf.innerText = `하프 (${halfAmt}냥)`;
      if (user.chips >= halfAmt) {
        btnHalf.disabled = false;
      } else {
        btnHalf.disabled = true;
      }

      const lastOpponentBet = this.currentBetLimit;
      const ddadangAmt = lastOpponentBet * 2;
      btnDdadang.innerText = `따당 (${ddadangAmt}냥)`;
      if (lastOpponentBet > 0 && user.chips >= ddadangAmt) {
        btnDdadang.disabled = false;
      } else {
        btnDdadang.disabled = true;
      }

      // Analyze user hand
      if (user.cards.length === 2) {
        const evaluated = JokboEvaluator.evaluate(user.cards[0], user.cards[1]);
        document.getElementById('user-jokbo-name').innerText = evaluated.name;
        document.getElementById('user-jokbo-desc').innerText = evaluated.desc;
        user.handJokbo = evaluated;
      }
    } else {
      btnDie.disabled = true;
      btnCheck.disabled = true;
      btnCall.disabled = true;
      btnHalf.disabled = true;
      btnDdadang.disabled = true;
      btnAllin.disabled = true;
    }
  }

  runTurnCycle() {
    this.updateUI();

    if (this.checkRoundComplete()) {
      this.triggerShowdown();
      return;
    }

    const currentP = this.players[this.activePlayerIdx];
    if (currentP.status !== 'active') {
      this.activePlayerIdx = (this.activePlayerIdx + 1) % this.players.length;
      this.runTurnCycle();
      return;
    }

    if (currentP.isCPU) {
      setTimeout(() => {
        this.cpuActionDecision(currentP);
      }, 1200);
    }
  }

  cpuActionDecision(cpu) {
    if (cpu.cards.length < 2) return;
    
    const callAmt = this.currentBetLimit - cpu.currentBet;
    const evaluated = JokboEvaluator.evaluate(cpu.cards[0], cpu.cards[1]);
    cpu.handJokbo = evaluated;

    const jokboStrength = evaluated.score; // 0 to 1000

    let action = 'die';
    
    // AI Heuristics
    if (cpu.profile === 'tight') {
      if (callAmt === 0) {
        action = 'check';
      } else if (jokboStrength >= 650) { // Al-ri or better
        action = Math.random() < 0.4 && cpu.chips >= Math.floor(this.pot/2) ? 'half' : 'call';
      } else if (jokboStrength >= 150) { // High Kkud
        action = 'call';
      } else {
        action = 'die';
      }
    } else if (cpu.profile === 'aggressive') {
      // Loves Half betting
      if (jokboStrength >= 600 || Math.random() < 0.3) {
        if (cpu.chips >= Math.floor(this.pot/2)) {
          action = 'half';
        } else {
          action = 'call';
        }
      } else if (jokboStrength >= 100) {
        action = 'call';
      } else {
        action = 'die';
      }
    } else {
      // Balanced
      if (callAmt === 0) {
        action = 'check';
      } else if (jokboStrength >= 600) {
        action = Math.random() < 0.3 && cpu.chips >= Math.floor(this.pot/2) ? 'half' : 'call';
      } else if (jokboStrength >= 120) {
        action = 'call';
      } else {
        action = 'die';
      }
    }

    this.executeAction(cpu, action);
  }

  handlePlayerAction(action) {
    const user = this.players[0];
    this.executeAction(user, action);
  }

  executeAction(player, action) {
    const badge = document.getElementById(player.id === 0 ? 'status-player' : `status-${player.id}`);

    if (action === 'die') {
      player.status = 'folded';
      this.addLog(`${player.name} 다이 (Fold).`, 'die');
      badge.innerText = "다이";
      badge.className = 'badge die';
    } else if (action === 'check') {
      this.addLog(`${player.name} 체크 (삥).`);
      badge.innerText = "체크";
      badge.className = 'badge check';
      seotdaSounds.playChipSound();
    } else if (action === 'call') {
      const needed = this.currentBetLimit - player.currentBet;
      const actual = Math.min(player.chips, needed);
      player.chips -= actual;
      player.currentBet += actual;
      this.pot += actual;

      this.addLog(`${player.name} 콜 (${actual}냥).`);
      badge.innerText = "콜";
      badge.className = 'badge call';
      seotdaSounds.playChipSound();

      if (player.chips === 0) {
        player.status = 'allin';
        this.addLog(`${player.name} 올인!`, 'system');
      }
    } else if (action === 'half') {
      const halfAmt = Math.floor(this.pot / 2);
      const needed = halfAmt;
      const actual = Math.min(player.chips, needed);
      player.chips -= actual;
      player.currentBet += actual;
      this.pot += actual;

      this.currentBetLimit = player.currentBet;
      this.playersActedThisRound = 0; // Reset betting loop

      this.addLog(`${player.name} 하프 베팅 (${actual}냥)!`, 'half');
      badge.innerText = "하프";
      badge.className = 'badge half';
      seotdaSounds.playChipSound();

      if (player.chips === 0) {
        player.status = 'allin';
      }
    } else if (action === 'ddadang') {
      const ddadangAmt = this.currentBetLimit * 2;
      const needed = ddadangAmt - player.currentBet;
      const actual = Math.min(player.chips, needed);
      player.chips -= actual;
      player.currentBet += actual;
      this.pot += actual;

      this.currentBetLimit = player.currentBet;
      this.playersActedThisRound = 0;

      this.addLog(`${player.name} 따당 베팅 (${actual}냥)!`, 'half');
      badge.innerText = "따당";
      badge.className = 'badge ddadang';
      seotdaSounds.playChipSound();

      if (player.chips === 0) {
        player.status = 'allin';
      }
    } else if (action === 'allin') {
      const actual = player.chips;
      player.chips = 0;
      player.currentBet += actual;
      this.pot += actual;

      if (player.currentBet > this.currentBetLimit) {
        this.currentBetLimit = player.currentBet;
        this.playersActedThisRound = 0;
      }

      player.status = 'allin';
      this.addLog(`${player.name} 전재산 올인 (${actual}냥)!!!`, 'system');
      badge.innerText = "올인";
      badge.className = 'badge allin';
      seotdaSounds.playChipSound();
    }

    this.playersActedThisRound++;
    
    // Rotate turn
    this.activePlayerIdx = (this.activePlayerIdx + 1) % this.players.length;
    this.ensureActivePlayer();

    setTimeout(() => {
      this.runTurnCycle();
    }, 400);
  }

  checkRoundComplete() {
    const active = this.players.filter(p => p.status === 'active');
    const unfolded = this.players.filter(p => p.status !== 'folded' && p.status !== 'out');
    
    if (unfolded.length <= 1) return true;

    const matched = active.every(p => p.currentBet === this.currentBetLimit);
    const acted = this.playersActedThisRound >= active.length;

    return matched && acted;
  }

  triggerShowdown() {
    this.addLog("--- 쇼다운 (패 공개) ---", 'system');

    // Reveal CPU cards
    this.players.forEach(p => {
      if (p.isCPU && p.status !== 'folded' && p.status !== 'out') {
        const holder = document.getElementById(`cards-cpu-${p.id}`);
        if (holder) {
          const cards = holder.querySelectorAll('.hwatu-card');
          cards.forEach(c => c.classList.add('reveal'));
          seotdaSounds.playHwatuSlap();
        }
      }
    });

    const contenders = this.players.filter(p => p.status !== 'folded' && p.status !== 'out');
    
    // Evaluate hands
    contenders.forEach(p => {
      p.handJokbo = JokboEvaluator.evaluate(p.cards[0], p.cards[1]);
      this.addLog(`${p.name} 족보: ${p.handJokbo.name}`, 'system');
    });

    // Check special cards checks (땡잡이, 암행어사, 구사 재경기)
    const hasGwangtta = contenders.some(p => p.handJokbo.score >= 980);
    const hasDdae = contenders.some(p => p.handJokbo.score >= 810 && p.handJokbo.score <= 900); // 1~9 Ddae (excludes JangDdae)
    
    // Update ratings for special cards if triggered
    contenders.forEach(p => {
      if (p.handJokbo.special === 'daejabi' && hasDdae) {
        p.handJokbo.score = 950; // Beats 1~9 Ddae
        p.handJokbo.name = "땡잡이 (땡 사냥 성공!)";
      } else if (p.handJokbo.special === 'amhaeng' && hasGwangtta) {
        // Amhaengeosa beats 18/13 Gwangtta (but not 38 Gwangtta)
        const highestGwang = contenders.map(c => c.handJokbo.score).reduce((a, b) => Math.max(a, b), 0);
        if (highestGwang < 1000) { // Highest is not 38 Gwangtta
          p.handJokbo.score = 995; // Beats 18/13 Gwangtta
          p.handJokbo.name = "암행어사 (어사 출두!)";
        }
      }
    });

    // Find highest rank
    let winner = contenders[0];
    let isRematchTriggered = false;

    for (let i = 1; i < contenders.length; i++) {
      if (contenders[i].handJokbo.score > winner.handJokbo.score) {
        winner = contenders[i];
      }
    }

    // Rematch checks (구사 or 사사)
    const highestScore = winner.handJokbo.score;
    // Gusa triggers rematch if highest hand is under Ddae (score < 810)
    const hasGusa = contenders.some(p => p.handJokbo.special === 'gusa');
    if (hasGusa && highestScore < 810) {
      isRematchTriggered = true;
    }

    // Sasa rematch (if monthly is 4+4 but let's check month sum)
    // Sasa is actually 4+4 which is 4-Ddae. But wait! Under standard rules:
    // If highest hand is under Ddae, and someone has 4+4, they can choose to rematch.
    // We already check Gusa, which is standard.

    if (isRematchTriggered) {
      this.isRematchActive = true;
      this.addLog("[재경기 발생] 구사(4·9)로 인해 판돈이 이월되고 재경기를 시작합니다!", 'system');
      
      document.getElementById('result-title').innerText = "재경기 발생!";
      document.getElementById('result-winner-name').innerText = "구사(4·9) 출현";
      document.getElementById('result-jokbo-desc').innerText = "최고 족보가 9끗 이하여서 이번 판돈은 이월됩니다.";
    } else {
      this.isRematchActive = false;
      winner.chips += this.pot;
      this.addLog(`${winner.name} 승리! ${this.pot}냥 획득! (${winner.handJokbo.name})`, 'win');
      seotdaSounds.playWinMelody();

      document.getElementById('result-title').innerText = "라운드 결과";
      document.getElementById('result-winner-name').innerText = `${winner.name} 승리!`;
      document.getElementById('result-jokbo-desc').innerText = `${winner.handJokbo.name} (으)로 ${this.pot}냥을 획득하였습니다.`;
    }

    // Trigger Result Modal
    document.getElementById('result-modal').classList.add('active');
    this.updateUI();
  }
}

// Start game
const seotda = new SeotdaGame();
