
import { GameState, QUIZ_QUESTIONS, WAVE_COMPONENTS } from './definitions';
import { formatTime, getGrade } from './utils';

// ==================== SCREEN MANAGEMENT ====================
export function showScreen(id: string): void {
  document.querySelectorAll('.screen').forEach(s => {
    s.classList.remove('active');
    (s as HTMLElement).style.display = 'none';
  });
  const target = document.getElementById(id)!;
  if (id === 'game-hud') {
    target.style.display = 'block';
    target.classList.add('active');
  } else {
    target.style.display = 'flex';
    target.classList.add('active');
  }
}

// ==================== LOGIN ====================
export function initLoginScreen(onStart: (data: { firstName: string; lastName: string; className: string; number: string }) => void): void {
  const btn = document.getElementById('start-btn')!;
  btn.addEventListener('click', () => handleLogin(onStart));
  btn.addEventListener('touchend', (e) => { e.preventDefault(); handleLogin(onStart); });
  ['input-firstname', 'input-lastname', 'input-class', 'input-number'].forEach(id => {
    document.getElementById(id)!.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Enter') handleLogin(onStart);
    });
  });
}

function handleLogin(onStart: Function): void {
  const first = (document.getElementById('input-firstname') as HTMLInputElement).value.trim();
  const last = (document.getElementById('input-lastname') as HTMLInputElement).value.trim();
  const cls = (document.getElementById('input-class') as HTMLInputElement).value.trim();
  const num = (document.getElementById('input-number') as HTMLInputElement).value.trim();
  if (!first || !last || !cls || !num) {
    showValidationError('กรุณากรอกข้อมูลให้ครบทุกช่อง');
    return;
  }
  onStart({ firstName: first, lastName: last, className: cls, number: num });
}

function showValidationError(msg: string): void {
  const existing = document.querySelector('.validation-error');
  if (existing) existing.remove();
  const el = document.createElement('div');
  el.className = 'validation-error';
  el.style.cssText = 'color:#ff6b6b;font-size:12px;text-align:center;padding:6px;border-radius:2px;background:rgba(200,0,0,0.2);border:1px solid rgba(200,0,0,0.4);margin-top:6px;text-shadow:1px 1px 0 #000;';
  el.textContent = '⚠️ ' + msg;
  document.querySelector('.login-form')!.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

// ==================== TUTORIAL ====================
export function initTutorialScreen(onPlay: () => void): void {
  const btn = document.getElementById('play-btn')!;
  btn.addEventListener('click', onPlay);
  btn.addEventListener('touchend', (e) => { e.preventDefault(); onPlay(); });
}

// ==================== HUD ====================
export function updateHUD(state: GameState): void {
  document.getElementById('hud-name')!.textContent = `${state.player.firstName} ${state.player.lastName}`;
  document.getElementById('hud-class')!.textContent = `ชั้น ${state.player.className} เลขที่ ${state.player.number}`;
  document.getElementById('score-value')!.textContent = state.score.toString();
  document.getElementById('progress-value')!.textContent = `${state.collectedParts.length}/8`;
}

export function showInteractionPrompt(show: boolean, text: string = ''): void {
  const el = document.getElementById('interaction-prompt')!;
  if (show) {
    el.classList.remove('hidden');
    document.getElementById('prompt-text')!.textContent = text;
  } else {
    el.classList.add('hidden');
  }
}

export function updateCollectedList(collectedIds: string[], wrongIds: string[]): void {
  const list = document.getElementById('collected-list')!;
  list.innerHTML = '';
  collectedIds.forEach(id => {
    const comp = WAVE_COMPONENTS.find(c => c.id === id)!;
    const item = document.createElement('div');
    item.className = 'collected-item';
    item.innerHTML = `${comp.icon} ${comp.nameTh}`;
    if (wrongIds.includes(id)) item.style.color = '#ff8888';
    list.appendChild(item);
  });
}

export function updateHotbar(collectedIds: string[]): void {
  const slotsEl = document.getElementById('hotbar-slots')!;
  slotsEl.innerHTML = '';
  WAVE_COMPONENTS.forEach(comp => {
    const slot = document.createElement('div');
    const collected = collectedIds.includes(comp.id);
    slot.className = `hotbar-slot ${collected ? 'collected' : 'empty'}`;
    slot.textContent = comp.icon;
    slot.title = comp.nameTh;
    slotsEl.appendChild(slot);
  });
}

// ==================== QUIZ ====================
export function showQuiz(
  componentId: string,
  onAnswer: (correct: boolean, componentId: string) => void,
  onClose: () => void
): void {
  const question = QUIZ_QUESTIONS.find(q => q.componentId === componentId);
  if (!question) return;

  const comp = WAVE_COMPONENTS.find(c => c.id === componentId)!;
  const panel = document.getElementById('quiz-panel')!;
  panel.classList.remove('hidden');

  document.getElementById('quiz-icon')!.textContent = comp.icon;
  document.getElementById('quiz-question')!.textContent = question.question;

  const choicesEl = document.getElementById('quiz-choices')!;
  const feedbackEl = document.getElementById('quiz-feedback')!;
  feedbackEl.classList.add('hidden');
  choicesEl.innerHTML = '';
  choicesEl.classList.remove('hidden');

  question.choices.forEach((choice, index) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = `${String.fromCharCode(65 + index)}. ${choice}`;
    btn.addEventListener('click', () => handleAnswer(index));
    btn.addEventListener('touchend', (e) => { e.preventDefault(); handleAnswer(index); });
    choicesEl.appendChild(btn);
  });

  function handleAnswer(index: number): void {
    const correct = index === question!.correctIndex;
    const btns = choicesEl.querySelectorAll('.choice-btn');
    btns.forEach((b, i) => {
      (b as HTMLButtonElement).disabled = true;
      if (i === question!.correctIndex) b.classList.add('correct');
      else if (i === index && !correct) b.classList.add('wrong');
    });

    feedbackEl.classList.remove('hidden');
    choicesEl.classList.add('hidden');

    const feedbackText = document.getElementById('feedback-text')!;
    const feedbackExp = document.getElementById('feedback-explanation')!;

    if (correct) {
      feedbackText.textContent = '🎉 ถูกต้อง! +10 คะแนน';
      feedbackText.style.color = '#88ff44';
    } else {
      feedbackText.textContent = `❌ ผิด — คำตอบที่ถูก: ${question!.choices[question!.correctIndex]}`;
      feedbackText.style.color = '#ff6666';
    }
    feedbackExp.textContent = question!.explanation;

    onAnswer(correct, componentId);

    const closeBtn = document.getElementById('feedback-close')!;
    const closeHandler = () => {
      panel.classList.add('hidden');
      onClose();
      closeBtn.removeEventListener('click', closeHandler);
      closeBtn.removeEventListener('touchend', closeHandler2);
    };
    const closeHandler2 = (e: Event) => { e.preventDefault(); closeHandler(); };
    closeBtn.addEventListener('click', closeHandler);
    closeBtn.addEventListener('touchend', closeHandler2);
  }
}

export function hideQuiz(): void {
  document.getElementById('quiz-panel')!.classList.add('hidden');
}

// ==================== INFO PANEL ====================
export function showInfoPanel(componentId: string): void {
  const comp = WAVE_COMPONENTS.find(c => c.id === componentId);
  if (!comp) return;
  const panel = document.getElementById('info-panel')!;
  panel.classList.remove('hidden');
  document.getElementById('info-title')!.textContent = `${comp.icon} ${comp.nameTh} (${comp.nameEn})`;
  document.getElementById('info-body')!.textContent = comp.explanation;
  document.getElementById('info-formula')!.textContent = `สูตร: ${comp.formula}`;
}

export function initInfoClose(): void {
  const closeBtn = document.getElementById('close-info')!;
  const hide = (e?: Event) => {
    if (e) e.preventDefault();
    document.getElementById('info-panel')!.classList.add('hidden');
  };
  closeBtn.addEventListener('click', hide);
  closeBtn.addEventListener('touchend', (e) => hide(e));
}

// ==================== WAVE HUD ====================
export function drawWaveHUD(): void {
  const canvas = document.getElementById('wave-canvas-hud') as HTMLCanvasElement;
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  const w = canvas.width, h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.strokeStyle = '#00eeff';
  ctx.lineWidth = 2;
  ctx.shadowColor = '#00eeff';
  ctx.shadowBlur = 4;
  ctx.beginPath();
  const t = Date.now() / 1000;
  for (let x = 0; x <= w; x += 2) {
    const y = h / 2 + (h / 2 - 6) * Math.sin(2 * Math.PI * (x / w * 2 - t * 0.5));
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  ctx.strokeStyle = 'rgba(0,200,255,0.25)';
  ctx.lineWidth = 1;
  ctx.shadowBlur = 0;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(0, h / 2);
  ctx.lineTo(w, h / 2);
  ctx.stroke();
  ctx.setLineDash([]);

  requestAnimationFrame(drawWaveHUD);
}

// ==================== RESULT ====================
export function showResultScreen(state: GameState): void {
  showScreen('result-screen');
  document.getElementById('result-name')!.textContent = `${state.player.firstName} ${state.player.lastName}`;
  document.getElementById('result-class')!.textContent = state.player.className;
  document.getElementById('result-number')!.textContent = state.player.number;

  const scoreEl = document.getElementById('result-score-big')!;
  let cur = 0;
  const target = state.score;
  const start = Date.now();
  const anim = () => {
    const p = Math.min((Date.now() - start) / 1500, 1);
    scoreEl.textContent = Math.round(target * p).toString();
    if (p < 1) requestAnimationFrame(anim);
  };
  anim();

  const { letter, cls } = getGrade(state.score, 80);
  const badge = document.getElementById('grade-badge')!;
  badge.textContent = letter;
  badge.className = 'grade-badge ' + cls;

  const partsList = document.getElementById('result-parts-list')!;
  partsList.innerHTML = '';
  WAVE_COMPONENTS.forEach(comp => {
    const found = state.collectedParts.includes(comp.id);
    const wrong = state.wrongAnswers.includes(comp.id);
    const b = document.createElement('div');
    b.className = 'result-part-badge' + (wrong ? ' wrong' : '');
    b.innerHTML = `${comp.icon} ${comp.nameTh} ${found ? (wrong ? '(ผิด)' : '✓') : '✗'}`;
    partsList.appendChild(b);
  });

  document.getElementById('result-timestamp')!.textContent = formatTime(new Date());
}

export function initResultActions(onRetry: () => void): void {
  const retryBtn = document.getElementById('retry-btn')!;
  retryBtn.addEventListener('click', onRetry);
  retryBtn.addEventListener('touchend', (e) => { e.preventDefault(); onRetry(); });

  const screenshotBtn = document.getElementById('screenshot-hint')!;
  const handleScreenshot = (e?: Event) => {
    if (e) e.preventDefault();
    screenshotBtn.textContent = '📸 กด Power + Volume Down เพื่อแคป!';
    screenshotBtn.style.background = 'linear-gradient(180deg, #ffcc00 0%, #aa8800 100%)';
    setTimeout(() => {
      screenshotBtn.textContent = '📸 แคปส่งครู';
      screenshotBtn.style.background = '';
    }, 3000);
  };
  screenshotBtn.addEventListener('click', handleScreenshot);
  screenshotBtn.addEventListener('touchend', (e) => handleScreenshot(e));
}

// ==================== ROTATE PROMPT ====================
export function checkOrientation(): void {
  const prompt = document.getElementById('rotate-prompt')!;
  const update = () => {
    if (window.innerHeight > window.innerWidth) prompt.classList.add('show');
    else prompt.classList.remove('show');
  };
  update();
  window.addEventListener('resize', update);
  window.addEventListener('orientationchange', () => setTimeout(update, 300));
}
