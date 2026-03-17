
export interface WaveComponent {
  id: string;
  nameTh: string;
  nameEn: string;
  icon: string;
  color: number;
  description: string;
  formula: string;
  explanation: string;
  position: { x: number; y: number; z: number };
  markerType: 'crest' | 'trough' | 'amplitude' | 'displacement' | 'wavelength' | 'period' | 'frequency' | 'phase';
  labelOnSign: string; // What's shown on the 3D sign (the "answer" at the location)
}

export interface PlayerData {
  firstName: string;
  lastName: string;
  className: string;
  number: string;
}

export interface QuizQuestion {
  componentId: string;
  question: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

export interface GameState {
  player: PlayerData;
  score: number;
  collectedParts: string[];
  wrongAnswers: string[];
  totalQuestions: number;
  currentQuizTarget: string | null;
  isGameRunning: boolean;
  isComplete: boolean;
}

// Spread markers across the map so player must explore
export const WAVE_COMPONENTS: WaveComponent[] = [
  {
    id: 'crest',
    nameTh: 'สันคลื่น',
    nameEn: 'Crest',
    icon: '🔴',
    color: 0xff3333,
    description: 'จุดสูงสุดของคลื่น',
    formula: 'y = +A',
    explanation: 'สันคลื่น (Crest) คือจุดที่สูงที่สุดของคลื่น มีการกระจัด y = +A ซึ่งเท่ากับแอมพลิจูดในทิศบวก',
    position: { x: -14, y: 0, z: -16 },
    markerType: 'crest',
    labelOnSign: 'สันคลื่น\nCrest\ny = +A'
  },
  {
    id: 'trough',
    nameTh: 'ท้องคลื่น',
    nameEn: 'Trough',
    icon: '🔵',
    color: 0x3388ff,
    description: 'จุดต่ำสุดของคลื่น',
    formula: 'y = -A',
    explanation: 'ท้องคลื่น (Trough) คือจุดต่ำสุดของคลื่น มีการกระจัด y = -A ซึ่งอยู่ตรงข้ามกับสันคลื่นพอดี',
    position: { x: 14, y: 0, z: -16 },
    markerType: 'trough',
    labelOnSign: 'ท้องคลื่น\nTrough\ny = -A'
  },
  {
    id: 'amplitude',
    nameTh: 'แอมพลิจูด',
    nameEn: 'Amplitude (A)',
    icon: '🟡',
    color: 0xffdd00,
    description: 'ระยะสูงสุดจากแนวสมดุล',
    formula: 'A = ymax',
    explanation: 'แอมพลิจูด (A) คือระยะทางสูงสุดจากตำแหน่งสมดุลถึงสันหรือท้องคลื่น บอกถึงพลังงานของคลื่น หน่วย: เมตร',
    position: { x: -22, y: 0, z: 0 },
    markerType: 'amplitude',
    labelOnSign: 'แอมพลิจูด\nAmplitude (A)\nA = ymax'
  },
  {
    id: 'displacement',
    nameTh: 'การกระจัด',
    nameEn: 'Displacement (y)',
    icon: '🟢',
    color: 0x00cc66,
    description: 'ระยะจากสมดุล ณ เวลาใดๆ',
    formula: 'y = A sin(ωt+φ)',
    explanation: 'การกระจัด (y) คือระยะห่างของอนุภาคจากตำแหน่งสมดุล ณ เวลาใดๆ เป็นปริมาณเวกเตอร์ มีทั้งขนาดและทิศทาง',
    position: { x: 22, y: 0, z: 0 },
    markerType: 'displacement',
    labelOnSign: 'การกระจัด\nDisplacement (y)\ny = A sin(ωt+φ)'
  },
  {
    id: 'wavelength',
    nameTh: 'ความยาวคลื่น',
    nameEn: 'Wavelength (λ)',
    icon: '🟠',
    color: 0xff8800,
    description: 'ระยะระหว่างสันคลื่น 2 ลูกติดกัน',
    formula: 'λ = v/f = vT',
    explanation: 'ความยาวคลื่น (λ) คือระยะทางระหว่างจุดที่มีเฟสเดียวกันสองจุดที่อยู่ใกล้กันที่สุด เช่น สันคลื่น 2 ลูกที่อยู่ติดกัน หน่วย: เมตร',
    position: { x: -14, y: 0, z: 16 },
    markerType: 'wavelength',
    labelOnSign: 'ความยาวคลื่น\nWavelength (λ)\nλ = v/f'
  },
  {
    id: 'period',
    nameTh: 'คาบ',
    nameEn: 'Period (T)',
    icon: '🟣',
    color: 0xaa44ff,
    description: 'เวลาสั่นครบ 1 รอบ',
    formula: 'T = 1/f (วินาที)',
    explanation: 'คาบ (T) คือเวลาที่อนุภาคใช้ในการสั่นสะเทือนครบ 1 รอบสมบูรณ์ หน่วย: วินาที สัมพันธ์กับความถี่โดย T = 1/f',
    position: { x: 14, y: 0, z: 16 },
    markerType: 'period',
    labelOnSign: 'คาบ\nPeriod (T)\nT = 1/f'
  },
  {
    id: 'frequency',
    nameTh: 'ความถี่',
    nameEn: 'Frequency (f)',
    icon: '⚪',
    color: 0xffffff,
    description: 'จำนวนรอบต่อ 1 วินาที',
    formula: 'f = 1/T (Hz)',
    explanation: 'ความถี่ (f) คือจำนวนรอบที่อนุภาคสั่นใน 1 วินาที หน่วย: เฮิรตซ์ (Hz) ความถี่สูง = คลื่นถี่ = พลังงานมาก',
    position: { x: 0, y: 0, z: -24 },
    markerType: 'frequency',
    labelOnSign: 'ความถี่\nFrequency (f)\nf = 1/T (Hz)'
  },
  {
    id: 'phase',
    nameTh: 'เฟสของคลื่น',
    nameEn: 'Phase (φ)',
    icon: '🔶',
    color: 0xff6600,
    description: 'สถานะการสั่นของคลื่น',
    formula: 'φ = ωt + φ₀',
    explanation: 'เฟส (φ) บ่งบอกสถานะการสั่น ณ ตำแหน่งและเวลาที่กำหนด คลื่นที่ต่างเฟส 180° จะสั่นสวนทางกัน เรียกว่าเฟสตรงข้าม',
    position: { x: 0, y: 0, z: 24 },
    markerType: 'phase',
    labelOnSign: 'เฟส\nPhase (φ)\nφ = ωt + φ₀'
  }
];

// Questions do NOT give away answers — player must go to location and observe
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    componentId: 'crest',
    question: '❓ ป้ายนี้อยู่ที่จุดใดของคลื่น?\n(สังเกตจากรูปคลื่นด้านบน)',
    choices: ['ท้องคลื่น (Trough)', 'สันคลื่น (Crest)', 'แอมพลิจูด (Amplitude)', 'การกระจัด (Displacement)'],
    correctIndex: 1,
    explanation: '✅ สันคลื่น (Crest) — จุดสูงสุด y = +A ป้ายนี้ตั้งอยู่ตรงยอดสูงสุดของคลื่น'
  },
  {
    componentId: 'trough',
    question: '❓ ป้ายนี้อยู่ที่จุดใดของคลื่น?\n(สังเกตจากรูปคลื่นด้านบน)',
    choices: ['สันคลื่น (Crest)', 'แอมพลิจูด (Amplitude)', 'ท้องคลื่น (Trough)', 'เฟส (Phase)'],
    correctIndex: 2,
    explanation: '✅ ท้องคลื่น (Trough) — จุดต่ำสุด y = -A ป้ายนี้อยู่ที่ก้นลึกสุดของคลื่น'
  },
  {
    componentId: 'amplitude',
    question: '❓ เส้นลูกศรสีทองนี้วัดปริมาณใดของคลื่น?\n(วัดจากแนวกลางถึงยอดสูงสุด)',
    choices: ['ความยาวคลื่น (λ)', 'คาบ (T)', 'แอมพลิจูด (A)', 'ความถี่ (f)'],
    correctIndex: 2,
    explanation: '✅ แอมพลิจูด (A) — ระยะห่างจากแนวสมดุลถึงจุดสูงสุด บอกความเข้มของพลังงานคลื่น'
  },
  {
    componentId: 'displacement',
    question: '❓ เส้นสีเขียวนี้แสดงปริมาณใดของอนุภาค?\n(ระยะจากแนวกลางถึงตำแหน่งปัจจุบัน)',
    choices: ['การกระจัด (Displacement)', 'แอมพลิจูด (Amplitude)', 'ความยาวคลื่น (λ)', 'คาบ (T)'],
    correctIndex: 0,
    explanation: '✅ การกระจัด (y) = A sin(ωt+φ) — ระยะห่างจากสมดุล ณ เวลาใดๆ เปลี่ยนตามเวลาตลอด'
  },
  {
    componentId: 'wavelength',
    question: '❓ เส้นสีส้มนี้วัดระยะอะไรระหว่างคลื่น?\n(ระหว่างจุดที่มีเฟสเดียวกัน)',
    choices: ['แอมพลิจูด (A)', 'คาบ (T)', 'ความถี่ (f)', 'ความยาวคลื่น (λ)'],
    correctIndex: 3,
    explanation: '✅ ความยาวคลื่น (λ) — ระยะระหว่างสันคลื่น 2 ลูกติดกัน สัมพันธ์ λ = v/f'
  },
  {
    componentId: 'period',
    question: '❓ นาฬิกานี้แสดงปริมาณใดของคลื่น?\n(เวลาที่ใช้สั่นครบ 1 รอบ)',
    choices: ['ความถี่ (f)', 'คาบ (T)', 'เฟส (φ)', 'แอมพลิจูด (A)'],
    correctIndex: 1,
    explanation: '✅ คาบ (T) — เวลา 1 รอบสมบูรณ์ หน่วย: วินาที (s) โดย T = 1/f'
  },
  {
    componentId: 'frequency',
    question: '❓ ตัวเลข "Hz" ที่เห็นบนป้ายนี้คือหน่วยของอะไร?\n(จำนวนรอบต่อวินาที)',
    choices: ['คาบ (T)', 'ความยาวคลื่น (λ)', 'ความถี่ (f)', 'เฟส (φ)'],
    correctIndex: 2,
    explanation: '✅ ความถี่ (f) = 1/T หน่วย Hz — จำนวนรอบที่เกิดขึ้นใน 1 วินาที ความถี่สูง = พลังงานมาก'
  },
  {
    componentId: 'phase',
    question: '❓ สัญลักษณ์ φ (ไฟ) บนป้ายนี้หมายถึงอะไร?\n(บ่งบอกสถานะการสั่นของคลื่น)',
    choices: ['แอมพลิจูด (A)', 'ความยาวคลื่น (λ)', 'คาบ (T)', 'เฟส (φ)'],
    correctIndex: 3,
    explanation: '✅ เฟส (φ = ωt + φ₀) — บอกสถานะการสั่น คลื่นต่างเฟส 180° จะรวมกันหักล้างพอดี'
  }
];
