/*
 * 조합 계산기 데이터 파일
 * 아이템을 추가하거나 수치를 고칠 때는 이 파일만 수정하면 됩니다.
 *
 * - 수치는 게임에 표시된 그대로 (부호 포함) 적습니다. 예) 발사 범위 -26%  →  spread: -26
 * - 능력 향상인지 저하인지는 STATS 의 low 값으로 자동 판단합니다.
 *     low: true  → 수치가 낮을수록 좋은 능력치 (발사 범위, 재장전 시간, 반동 등)
 *     low 없음   → 수치가 높을수록 좋은 능력치
 * - 점수 계산: 능력치 하나의 "가장 좋은 단일 수치"(모든 캐릭터 통틀어)가 100점입니다. (STATS 의 w 로 중요도를 조절할 수 있습니다.)
 *
 * 구조
 * - COMMON: 모든 캐릭터가 함께 쓰는 장비 (바이오 노드 세트 포함)
 * - CHARACTERS: 캐릭터별 전용 장비(own)와 무기(weapons). 전용 장비는 칸마다 하나씩이며, 해당 캐릭터의 세트 효과(set)를 가집니다.
 * - 새 캐릭터를 추가하려면 CHARACTERS 에 항목을 하나 더 만들고, 세트 효과는 SETS 에 추가하면 됩니다.
 */

export const WEIGHTS = { atk: 0.5, def: 0.3, util: 0.2 };   // 공격 50%, 방어 30%, 유틸리티 20%
export const POWER_SCALE = 10000;                            // 전투력 표시 배율

/* cat: atk(공격) / def(방어) / util(유틸리티), unit: 표시 단위, low: 낮을수록 좋음, w: 중요도 배수(기본 1) */
export const STATS = {
  // 방어
  hpRegen:       { ko: "초당 체력", en: "HP regen /s", cat: "def", unit: "" },
  armorRegen:    { ko: "초당 방어력", en: "Armor regen /s", cat: "def", unit: "" },
  maxHp:         { ko: "최대 체력", en: "Max HP", cat: "def", unit: "%" },
  maxArmor:      { ko: "최대 방어력", en: "Max armor", cat: "def", unit: "%" },
  healTeamRegen: { ko: "팀 치유 시 초당 체력 재생", en: "HP regen /s during team heal", cat: "def", unit: "" },
  healDmgTaken:  { ko: "치유 중 받는 대미지", en: "Damage taken while healing", cat: "def", unit: "%", low: true },
  skillWall:     { ko: "스킬 에너지 벽 내구성", en: "Skill energy wall durability", cat: "def", unit: "" },
  skillZoneTaken:{ ko: "스킬 구역 내부에서 받는 대미지", en: "Damage taken inside skill zone", cat: "def", unit: "%", low: true },
  // 공격
  spread:        { ko: "무기 발사 범위", en: "Weapon spread", cat: "atk", unit: "%", low: true },
  adsSpread:     { ko: "조준 시 발사 범위", en: "Spread when aiming", cat: "atk", unit: "%", low: true },
  moveSpread:    { ko: "이동 중 발사 범위", en: "Spread while moving", cat: "atk", unit: "%", low: true },
  spreadCoef:    { ko: "확산 계수", en: "Spread factor", cat: "atk", unit: "%", low: true },
  recoil:        { ko: "무기 반동", en: "Recoil", cat: "atk", unit: "%", low: true },
  adsRange:      { ko: "조준 시 무기 사거리", en: "Range when aiming", cat: "atk", unit: "" },
  range:         { ko: "발사 거리", en: "Firing range", cat: "atk", unit: "" },
  fireRate:      { ko: "발사 속도", en: "Fire rate", cat: "atk", unit: "%" },
  pen:           { ko: "관통 파워", en: "Penetration power", cat: "atk", unit: "" },
  armorPen:      { ko: "방어력 관통", en: "Armor penetration", cat: "atk", unit: "" },
  armorPenPct:   { ko: "방어력 관통(%)", en: "Armor penetration (%)", cat: "atk", unit: "%" },
  vsArmorDmg:    { ko: "방어력 상대 대미지", en: "Damage vs armor", cat: "atk", unit: "%" },
  vsHpDmg:       { ko: "체력 상대 대미지", en: "Damage vs HP", cat: "atk", unit: "%" },
  skillZoneDmg:  { ko: "스킬 구역 상대 대미지", en: "Damage in skill zone", cat: "atk", unit: "%" },
  skillDmg:      { ko: "스킬 대미지", en: "Skill damage", cat: "atk", unit: "%" },
  afterSkillDmg: { ko: "스킬 사용 후 무기 대미지", en: "Weapon damage after skill", cat: "atk", unit: "%" },
  skillPen:      { ko: "스킬 활성화 시 관통 파워", en: "Penetration power while skill is active", cat: "atk", unit: "" },
  // 유틸리티
  view:          { ko: "시야 범위", en: "Vision range", cat: "util", unit: "" },
  moveSpeed:     { ko: "이동 속도", en: "Move speed", cat: "util", unit: "%" },
  adsMove:       { ko: "조준 시 이동 속도", en: "Move speed when aiming", cat: "util", unit: "%" },
  runNoise:      { ko: "달리기 소음", en: "Running noise", cat: "util", unit: "%", low: true },
  adsTime:       { ko: "무기 조준 시간", en: "Aim time", cat: "util", unit: "%", low: true },
  reload:        { ko: "재장전 시간", en: "Reload time", cat: "util", unit: "%", low: true },
  swap:          { ko: "기본 무기 전환 시간", en: "Weapon swap time", cat: "util", unit: "%", low: true },
  ammoPick:      { ko: "탄약 줍기 시간", en: "Ammo pickup time", cat: "util", unit: "%", low: true },
  itemPick:      { ko: "아이템 줍기 시간", en: "Item pickup time", cat: "util", unit: "%", low: true },
  boxOpen:       { ko: "상자 열기 시간", en: "Crate opening time", cat: "util", unit: "%", low: true },
  magazine:      { ko: "탄창", en: "Magazine", cat: "util", unit: "" },
  skillDur:      { ko: "스킬 지속 시간", en: "Skill duration", cat: "util", unit: "" },
  skillRadius:   { ko: "스킬 능력 반경", en: "Skill ability radius", cat: "util", unit: "" },
  skillMaxRange: { ko: "스킬 최대 거리", en: "Skill max range", cat: "util", unit: "" }
};

/* 세트 효과. 아래 목록은 게임 표기대로 "그 단계에서 적용되는 효과 전체"입니다. (낮은 단계 효과가 포함되어 있어 합치지 않고 가장 높은 단계 하나만 적용합니다.) */
export const SETS = {
  g: {
    ko: "중력의 힘", en: "Gravity Force",
    tiers: {
      2: { healTeamRegen: 10, maxArmor: 10 },
      4: { healTeamRegen: 10, maxArmor: 10, boxOpen: -40, skillDur: 1, healDmgTaken: -20 },
      6: { healTeamRegen: 10, maxArmor: 10, boxOpen: -40, skillDur: 1, healDmgTaken: -20, adsRange: 21, skillZoneDmg: 10 }
    }
  },
  s: {
    ko: "사토시 사이버", en: "Satoshi Cyber",
    tiers: {
      2: { healTeamRegen: 10, adsSpread: -18 },
      4: { healTeamRegen: 10, adsSpread: -18, boxOpen: -40, skillDur: 1, healDmgTaken: -20 },
      6: { healTeamRegen: 10, adsSpread: -18, boxOpen: -40, skillDur: 1, healDmgTaken: -20, adsRange: 21, skillWall: 5 }
    }
  },
  t: {
    ko: "테스 전기", en: "Tess Electric",
    tiers: {
      2: { healTeamRegen: 10, reload: -21 },
      4: { healTeamRegen: 10, reload: -21, boxOpen: -40, skillRadius: 25, healDmgTaken: -20 },
      6: { healTeamRegen: 10, reload: -21, boxOpen: -40, skillRadius: 25, healDmgTaken: -20, vsArmorDmg: 10, skillZoneTaken: -10 }
    }
  },
  y: {
    ko: "비 그림자", en: "Bi Shadow",
    tiers: {
      2: { healTeamRegen: 10, armorRegen: 15 },
      4: { healTeamRegen: 10, armorRegen: 15, boxOpen: -40, skillMaxRange: 30, healDmgTaken: -20 },
      6: { healTeamRegen: 10, armorRegen: 15, boxOpen: -40, skillMaxRange: 30, healDmgTaken: -20, pen: 10, skillDmg: 10 }
    }
  },
  d: {
    ko: "닥 서바이버", en: "Doc Survivor",
    tiers: {
      2: { healTeamRegen: 10, fireRate: 9 },
      4: { healTeamRegen: 10, fireRate: 9, boxOpen: -40, skillRadius: 50, healDmgTaken: -20 },
      6: { healTeamRegen: 10, fireRate: 9, boxOpen: -40, skillRadius: 50, healDmgTaken: -20, vsHpDmg: 9, skillDmg: 10 }
    }
  },
  p: {
    ko: "스토커 펑크", en: "Stalker Punk",
    tiers: {
      2: { healTeamRegen: 10, moveSpeed: 10 },
      4: { healTeamRegen: 10, moveSpeed: 10, boxOpen: -40, afterSkillDmg: 7, healDmgTaken: -20 },
      6: { healTeamRegen: 10, moveSpeed: 10, boxOpen: -40, afterSkillDmg: 7, healDmgTaken: -20, vsArmorDmg: 9, skillDur: 1 }
    }
  },
  w: {
    ko: "레비 우드랜드", en: "Levi Woodland",
    tiers: {
      2: { healTeamRegen: 10, reload: -21 },
      4: { healTeamRegen: 10, reload: -21, boxOpen: -40, skillDur: 1, healDmgTaken: -20 },
      6: { healTeamRegen: 10, reload: -21, boxOpen: -40, skillDur: 1, healDmgTaken: -20, recoil: -29, skillPen: 2 }
    }
  },
  b: {
    ko: "바이오 노드", en: "Bio Node",
    tiers: {
      2: { armorPen: 2 },
      4: { armorPen: 2, magazine: 3 },
      6: { armorPen: 2, magazine: 3, runNoise: -11, boxOpen: -15 }
    }
  }
};

/* 장비 칸 */
const SLOTS = [
  ["hat", "모자", "Hat"], ["body", "몸통", "Body"], ["glove", "장갑", "Gloves"],
  ["shoes", "신발", "Boots"], ["acc1", "악세1", "Accessory 1"], ["acc2", "악세2", "Accessory 2"]
];

/* 공통 장비 (모든 캐릭터가 사용). set: b = 바이오 노드 */
const COMMON = {
  hat: [
    { name: "바이오 노드 EYE", set: "b", fx: { spread: -26, adsMove: 19 } },
    { name: "보호 안경", fx: { view: 67 } },
    { name: "지휘관의 베레모", fx: { runNoise: -27 } },
    { name: "전투 헤드밴드", fx: { adsRange: 26 } },
    { name: "전술 광학", fx: { spread: -27 } },
    { name: "특수부대 광학", fx: { adsTime: -26 } }
  ],
  body: [
    { name: "보병 조끼", fx: { maxHp: 14 } },
    { name: "바이오 노드 HEART", set: "b", fx: { pen: 11, armorPen: 10 } },
    { name: "일반 몸통 방어구", fx: { maxArmor: 14 } },
    { name: "리플렉스 임플란트", fx: { recoil: -39 } },
    { name: "방어구 임플란트", fx: { armorRegen: 19 } },
    { name: "치유 임플란트", fx: { hpRegen: 19 } }
  ],
  glove: [
    { name: "스파이크 어깨", fx: { armorPenPct: 18 } },
    { name: "전술 장갑", fx: { reload: -39, swap: -39 } },
    { name: "일반 어깨 패드", fx: { vsArmorDmg: 14 } },
    { name: "특수부대 장갑", fx: { ammoPick: -39 } },
    { name: "기술 어깨", fx: { itemPick: -39 } },
    { name: "바이오 노드 ARM", set: "b", fx: { reload: -26, itemPick: -37 } }
  ],
  shoes: [
    { name: "러너 부츠", fx: { moveSpeed: 14 } },
    { name: "테코 무릎 패드", fx: { fireRate: 14 } },
    { name: "일반 부츠", fx: { moveSpread: -27 } },
    { name: "정교한 임플란트", fx: { adsMove: 32 } },
    { name: "바이오 노드 LEG", set: "b", fx: { adsTime: -26, moveSpread: -26 } },
    { name: "전술 무릎 패드", fx: { adsSpread: -27 } }
  ],
  acc1: [
    { name: "폭력배 너클", fx: { vsHpDmg: 11 } },
    { name: "결혼 반지", fx: { vsArmorDmg: 11 } },
    { name: "자물쇠 부적", fx: { ammoPick: -19 } },
    { name: "바이오 노드 RING", set: "b", fx: { armorRegen: 19 } },
    { name: "에너지 코일", fx: { armorRegen: 12 } },
    { name: "개인 ID반지", fx: { hpRegen: 12 } }
  ],
  acc2: [
    { name: "에코 레이더", fx: { view: 51 } },
    { name: "스캔 플래시라이트", fx: { maxHp: 11 } },
    { name: "바이오 노드 RAD", set: "b", fx: { adsSpread: -27 } },
    { name: "폭발 장치", fx: { adsRange: 17 } },
    { name: "스파이 구체", fx: { maxArmor: 11 } },
    { name: "가스 수류탄", fx: { armorPenPct: 11 } }
  ]
};

/* 캐릭터 전용 장비 + 공통 장비를 합쳐서 칸별 목록을 만듭니다. (전용 장비가 맨 위) */
function buildEquip(own) {
  return SLOTS.map(function (sl) {
    return { id: sl[0], ko: sl[1], en: sl[2], items: [own[sl[0]]].concat(COMMON[sl[0]]) };
  });
}

/* 무기 칸 (능력 향상과 능력 저하를 한 곳에 적습니다. lv: 등급) */
function weaponSlots(w) {
  return [
    { id: "muzzle", ko: "총구", en: "Muzzle", items: w.muzzle },
    { id: "scope", ko: "조준기", en: "Scope", items: w.scope },
    { id: "spring", ko: "스프링", en: "Spring", items: w.spring },
    { id: "grip", ko: "그립", en: "Grip", items: w.grip }
  ];
}

export const CHARACTERS = [
  {
    id: "graviel", name: "그라비엘", set: "g",
    equip: buildEquip({
      hat: { name: "중력의 힘 바이저", set: "g", fx: { hpRegen: 19, view: 66 } },
      body: { name: "중력의 힘 방어구", set: "g", fx: { pen: 11, maxHp: 13 } },
      glove: { name: "중력의 힘 장갑", set: "g", fx: { armorRegen: 19, armorPen: 11 } },
      shoes: { name: "중력의 힘 부츠", set: "g", fx: { moveSpeed: 12, reload: -26 } },
      acc1: { name: "중력의 힘 밴드", set: "g", fx: { vsArmorDmg: 12, vsHpDmg: 11 } },
      acc2: { name: "중력의 힘 수류탄", set: "g", fx: { recoil: -38, runNoise: -26 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "스러슬", lv: 4, fx: { fireRate: 9, spread: 9 } },
        { name: "벨로럽트", lv: 4, fx: { pen: 4, magazine: -4 } },
        { name: "제트모", lv: 4, fx: { armorPen: 6, range: -14 } },
        { name: "그래브보어", lv: 5, fx: { fireRate: 10, pen: 5, spread: 10, magazine: -3 } },
        { name: "펄스트라인", lv: 5, fx: { armorPen: 8, pen: 5, magazine: -3, range: -16 } }
      ],
      scope: [
        { name: "레티날리스", lv: 4, fx: { spread: -14, pen: -4 } },
        { name: "게이전", lv: 4, fx: { moveSpread: -14, reload: 9 } },
        { name: "포큘론", lv: 4, fx: { spreadCoef: -14, magazine: -4 } },
        { name: "패럴랙시스", lv: 5, fx: { spread: -15, moveSpread: -15, reload: 10, pen: -3 } },
        { name: "록리프트", lv: 5, fx: { moveSpread: -15, spreadCoef: -15, reload: 10, magazine: -3 } }
      ],
      spring: [
        { name: "오실란", lv: 4, fx: { moveSpread: -14, range: -14 } },
        { name: "리코일럭스", lv: 4, fx: { magazine: 4, reload: 9 } },
        { name: "엘라스트릭스", lv: 4, fx: { armorPen: 6, fireRate: -7 } },
        { name: "텐서론", lv: 5, fx: { moveSpread: -15, magazine: 5, reload: 10, range: -16 } },
        { name: "키네트레스", lv: 5, fx: { magazine: 5, armorPen: 8, fireRate: -8, reload: 10 } }
      ],
      grip: [
        { name: "마그힐트", lv: 4, fx: { fireRate: 9, range: -14 } },
        { name: "이너틱스", lv: 4, fx: { spreadCoef: -14, adsRange: -12 } },
        { name: "앵크랙스", lv: 4, fx: { range: 18, fireRate: -7 } },
        { name: "그래브브레이스", lv: 5, fx: { fireRate: 10, spreadCoef: -15, range: -16, adsRange: -15 } },
        { name: "클램프헥스", lv: 5, fx: { spreadCoef: -15, range: 21, fireRate: -8, adsRange: -15 } }
      ]
    })
  },
  {
    id: "satoshi", name: "사토시", set: "s",
    equip: buildEquip({
      hat: { name: "사토시 사이버 눈", set: "s", fx: { maxArmor: 13, reload: -26 } },
      body: { name: "사토시 사이버 어깨 패드", set: "s", fx: { armorPen: 10, adsMove: 20 } },
      glove: { name: "사토시 사이버 핸드", set: "s", fx: { maxHp: 13, itemPick: -38 } },
      shoes: { name: "사토시 사이버 다리", set: "s", fx: { recoil: -38, moveSpeed: 13 } },
      acc1: { name: "사토시 사이버 반지", set: "s", fx: { moveSpread: -27, view: 66 } },
      acc2: { name: "사토시 사이버 오브", set: "s", fx: { vsArmorDmg: 12, runNoise: -26 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "드러지", lv: 4, fx: { adsRange: 17, vsArmorDmg: -7 } },
        { name: "카라텍스", lv: 4, fx: { vsHpDmg: 9, range: -14 } },
        { name: "머크루트", lv: 4, fx: { pen: 4, fireRate: -7 } },
        { name: "옵스큐리얼", lv: 5, fx: { vsHpDmg: 10, adsRange: 20, range: -16, vsArmorDmg: -8 } },
        { name: "슬라이서", lv: 5, fx: { vsHpDmg: 10, pen: 5, fireRate: -8, range: -16 } }
      ],
      scope: [
        { name: "크로노스", lv: 4, fx: { adsRange: 17, vsHpDmg: -7 } },
        { name: "흑요석", lv: 4, fx: { pen: 4, range: -14 } },
        { name: "그루브", lv: 4, fx: { vsHpDmg: 9, adsRange: -12 } },
        { name: "소용돌이", lv: 5, fx: { pen: 5, adsRange: 20, vsHpDmg: -8, range: -16 } },
        { name: "첨탑", lv: 5, fx: { vsHpDmg: 10, pen: 5, range: -16, adsRange: -15 } }
      ],
      spring: [
        { name: "카울라크", lv: 4, fx: { spreadCoef: -14, pen: -4 } },
        { name: "그레이브타이드", lv: 4, fx: { adsRange: 17, fireRate: -7 } },
        { name: "널베인", lv: 4, fx: { reload: -9, magazine: -4 } },
        { name: "드리프트래시", lv: 5, fx: { spreadCoef: -15, adsRange: 20, fireRate: -8, pen: -3 } },
        { name: "제타", lv: 5, fx: { reload: -10, adsRange: 20, fireRate: -8, magazine: -3 } }
      ],
      grip: [
        { name: "쇼크", lv: 4, fx: { spreadCoef: -14, fireRate: -7 } },
        { name: "실켄로트", lv: 4, fx: { range: 18, reload: 9 } },
        { name: "베르덱스", lv: 4, fx: { moveSpread: -14, adsRange: -12 } },
        { name: "클램프조", lv: 5, fx: { spreadCoef: -15, range: 21, fireRate: -8, reload: 10 } },
        { name: "픽터", lv: 5, fx: { moveSpread: -15, range: 21, reload: 10, adsRange: -15 } }
      ]
    })
  },
  {
    id: "tess", name: "테스", set: "t",
    equip: buildEquip({
      hat: { name: "테스 전기 뿔", set: "t", fx: { armorRegen: 19, view: 66 } },
      body: { name: "테스 전기 심장", set: "t", fx: { armorPen: 10, maxArmor: 13 } },
      glove: { name: "테스 전기 장갑", set: "t", fx: { fireRate: 13, runNoise: -26 } },
      shoes: { name: "테스 전기 부츠", set: "t", fx: { hpRegen: 19, moveSpeed: 13 } },
      acc1: { name: "테스 전기 반지", set: "t", fx: { vsHpDmg: 11, adsRange: 26 } },
      acc2: { name: "테스 전기 테이저", set: "t", fx: { recoil: -38, maxHp: 13 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "엣지", lv: 4, fx: { spreadCoef: -14, reload: 9 } },
        { name: "벌집", lv: 4, fx: { fireRate: 9, armorPen: -4 } },
        { name: "매로우게이트", lv: 4, fx: { vsArmorDmg: 9, range: -14 } },
        { name: "스밀리안", lv: 5, fx: { fireRate: 10, spreadCoef: -15, reload: 10, armorPen: -5 } },
        { name: "디오", lv: 5, fx: { vsArmorDmg: 10, fireRate: 10, armorPen: -5, range: -16 } }
      ],
      scope: [
        { name: "네스트라인", lv: 4, fx: { fireRate: 9, vsArmorDmg: -7 } },
        { name: "아르코", lv: 4, fx: { spreadCoef: -14, reload: 9 } },
        { name: "브랙트", lv: 4, fx: { vsArmorDmg: 9, fireRate: -7 } },
        { name: "레든", lv: 5, fx: { fireRate: 10, spreadCoef: -15, vsArmorDmg: -8, reload: 10 } },
        { name: "갈바니", lv: 5, fx: { vsArmorDmg: 10, spreadCoef: -15, fireRate: -8, reload: 10 } }
      ],
      spring: [
        { name: "프로스트턴", lv: 4, fx: { moveSpread: -14, adsRange: -12 } },
        { name: "샷트라", lv: 4, fx: { magazine: 4, reload: 9 } },
        { name: "고어라인", lv: 4, fx: { armorPen: 6, vsHpDmg: -7 } },
        { name: "스피어", lv: 5, fx: { moveSpread: -15, magazine: 5, reload: 10, adsRange: -15 } },
        { name: "린트글래스", lv: 5, fx: { magazine: 5, armorPen: 8, vsHpDmg: -8, reload: 10 } }
      ],
      grip: [
        { name: "라비클", lv: 4, fx: { magazine: 4, vsArmorDmg: -7 } },
        { name: "베일", lv: 4, fx: { moveSpread: -14, range: -14 } },
        { name: "라쿠나", lv: 4, fx: { armorPen: 6, magazine: -4 } },
        { name: "할버드", lv: 5, fx: { moveSpread: -15, magazine: 5, vsArmorDmg: -8, range: -16 } },
        { name: "니콜라", lv: 5, fx: { moveSpread: -15, armorPen: 8, magazine: -3, range: -16 } }
      ]
    })
  },
  {
    id: "bi", name: "비", set: "y",
    equip: buildEquip({
      hat: { name: "비 그림자 핀", set: "y", fx: { hpRegen: 19, view: 66 } },
      body: { name: "비 그림자 하트", set: "y", fx: { moveSpread: -27, maxHp: 13 } },
      glove: { name: "비 그림자 너클", set: "y", fx: { fireRate: 13, armorPen: 11 } },
      shoes: { name: "비 그림자 부츠", set: "y", fx: { vsArmorDmg: 12, moveSpeed: 12 } },
      acc1: { name: "비 그림자 장신구", set: "y", fx: { reload: -26, vsHpDmg: 11 } },
      acc2: { name: "비 그림자 쿠나이", set: "y", fx: { maxArmor: 13, runNoise: -26 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "서지", lv: 4, fx: { fireRate: 9, spread: 9 } },
        { name: "혜성", lv: 4, fx: { pen: 4, magazine: -4 } },
        { name: "전갈", lv: 4, fx: { armorPen: 6, range: -14 } },
        { name: "스파크", lv: 5, fx: { fireRate: 10, pen: 5, spread: 10, magazine: -3 } },
        { name: "테세라", lv: 5, fx: { armorPen: 8, pen: 5, magazine: -3, range: -16 } }
      ],
      scope: [
        { name: "룬", lv: 4, fx: { spread: -14, pen: -4 } },
        { name: "갤로셋", lv: 4, fx: { moveSpread: -14, reload: 9 } },
        { name: "스카디", lv: 4, fx: { spreadCoef: -14, magazine: -4 } },
        { name: "마이어스틸", lv: 5, fx: { spread: -15, moveSpread: -15, reload: 10, pen: -3 } },
        { name: "커널리스", lv: 5, fx: { moveSpread: -15, spreadCoef: -15, reload: 10, magazine: -3 } }
      ],
      spring: [
        { name: "린들", lv: 4, fx: { moveSpread: -14, range: -14 } },
        { name: "플렉루트", lv: 4, fx: { magazine: 4, reload: 9 } },
        { name: "오딘", lv: 4, fx: { armorPen: 6, fireRate: -7 } },
        { name: "발키리", lv: 5, fx: { moveSpread: -15, magazine: 5, reload: 10, range: -16 } },
        { name: "블리스터론", lv: 5, fx: { magazine: 5, armorPen: 8, fireRate: -8, reload: 10 } }
      ],
      grip: [
        { name: "와이어바인드", lv: 4, fx: { fireRate: 9, range: -14 } },
        { name: "코렐", lv: 4, fx: { spreadCoef: -14, adsRange: -12 } },
        { name: "개시", lv: 4, fx: { range: 18, fireRate: -7 } },
        { name: "임펄스", lv: 5, fx: { fireRate: 10, spreadCoef: -15, range: -16, adsRange: -15 } },
        { name: "스로스크", lv: 5, fx: { spreadCoef: -15, range: 21, fireRate: -8, adsRange: -15 } }
      ]
    })
  },
  {
    id: "doc", name: "닥", set: "d",
    equip: buildEquip({
      hat: { name: "닥 서바이버 마스크", set: "d", fx: { spread: -27, view: 66 } },
      body: { name: "닥 서바이버 벨트", set: "d", fx: { hpRegen: 19, recoil: -38 } },
      glove: { name: "닥 서바이버 장갑", set: "d", fx: { vsArmorDmg: 12, adsRange: 26 } },
      shoes: { name: "닥 서바이버 부츠", set: "d", fx: { moveSpeed: 13, runNoise: -26 } },
      acc1: { name: "닥 서바이버 목걸이", set: "d", fx: { maxHp: 13, adsMove: 20 } },
      acc2: { name: "닥 서바이버 로켓", set: "d", fx: { armorPen: 10, itemPick: -38 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "빙하", lv: 4, fx: { vsHpDmg: 9, fireRate: -7 } },
        { name: "타우", lv: 4, fx: { pen: 4, magazine: -4 } },
        { name: "카파", lv: 4, fx: { fireRate: 9, vsHpDmg: -7 } },
        { name: "스코치헬름", lv: 5, fx: { vsHpDmg: 10, pen: 5, fireRate: -8, magazine: -10 } },
        { name: "오버번", lv: 5, fx: { fireRate: 10, pen: 5, vsHpDmg: -8, magazine: -10 } }
      ],
      scope: [
        { name: "래치쏜", lv: 4, fx: { armorPen: 6, adsRange: -12 } },
        { name: "원", lv: 4, fx: { pen: 4, reload: 9 } },
        { name: "앵커", lv: 4, fx: { adsRange: 17, armorPen: -4 } },
        { name: "바이슨", lv: 5, fx: { armorPen: 8, pen: 5, reload: 10, adsRange: -15 } },
        { name: "하데스", lv: 5, fx: { pen: 5, adsRange: 20, reload: 10, armorPen: -5 } }
      ],
      spring: [
        { name: "블레이즈웰", lv: 4, fx: { vsHpDmg: 9, vsArmorDmg: -7 } },
        { name: "균열", lv: 4, fx: { moveSpread: -14, fireRate: -7 } },
        { name: "알파", lv: 4, fx: { vsArmorDmg: 9, vsHpDmg: -7 } },
        { name: "협곡", lv: 5, fx: { vsHpDmg: 10, moveSpread: -15, vsArmorDmg: -8, fireRate: -8 } },
        { name: "그래블링크", lv: 5, fx: { vsArmorDmg: 10, moveSpread: -15, vsHpDmg: -8, fireRate: -8 } }
      ],
      grip: [
        { name: "브랜", lv: 4, fx: { armorPen: 6, adsRange: -12 } },
        { name: "몰트릭스", lv: 4, fx: { vsArmorDmg: 9, range: -14 } },
        { name: "일렉트로", lv: 4, fx: { adsRange: 17, armorPen: -4 } },
        { name: "시타델", lv: 5, fx: { vsArmorDmg: 10, armorPen: 8, range: -16, adsRange: -15 } },
        { name: "글룸", lv: 5, fx: { vsArmorDmg: 10, adsRange: 20, armorPen: -5, range: -16 } }
      ]
    })
  },
  {
    id: "stalker", name: "스토커", set: "p",
    equip: buildEquip({
      hat: { name: "스토커 펑크 모자", set: "p", fx: { adsRange: 26, view: 66 } },
      body: { name: "스토커 펑크 벨트", set: "p", fx: { spread: -27, armorPen: 11 } },
      glove: { name: "스토커 펑크 어깨패드", set: "p", fx: { maxHp: 13, armorRegen: 19 } },
      shoes: { name: "스토커 펑크 스니커", set: "p", fx: { fireRate: 13, runNoise: -26 } },
      acc1: { name: "스토커 펑크 체인", set: "p", fx: { vsHpDmg: 11, ammoPick: -38 } },
      acc2: { name: "스토커 펑크 레이저", set: "p", fx: { magazine: 7, recoil: -38 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "레볼트", lv: 4, fx: { vsHpDmg: 9, magazine: -4 } },
        { name: "패럴랙스", lv: 4, fx: { pen: 4, fireRate: -7 } },
        { name: "노바", lv: 4, fx: { magazine: 4, vsHpDmg: -7 } },
        { name: "글리치스파이어", lv: 5, fx: { vsHpDmg: 10, pen: 5, fireRate: -8, magazine: -4 } },
        { name: "데몬", lv: 5, fx: { magazine: 5, pen: 5, vsHpDmg: -8, fireRate: -8 } }
      ],
      scope: [
        { name: "신들", lv: 4, fx: { armorPen: 6, adsRange: -12 } },
        { name: "스텐실", lv: 4, fx: { range: 18, pen: -4 } },
        { name: "오버드라이브", lv: 4, fx: { adsRange: 17, armorPen: -4 } },
        { name: "워렌", lv: 5, fx: { armorPen: 8, range: 21, pen: -3, adsRange: -15 } },
        { name: "노멕스", lv: 5, fx: { range: 21, adsRange: 20, armorPen: -5, pen: -3 } }
      ],
      spring: [
        { name: "스카이라치", lv: 4, fx: { vsArmorDmg: 9, fireRate: -7 } },
        { name: "부트트랩", lv: 4, fx: { vsHpDmg: 9, magazine: -4 } },
        { name: "눌라크", lv: 4, fx: { fireRate: 9, vsArmorDmg: -7 } },
        { name: "트레머", lv: 5, fx: { vsHpDmg: 10, vsArmorDmg: 10, fireRate: -8, magazine: -4 } },
        { name: "그릿혼", lv: 5, fx: { vsHpDmg: 10, fireRate: 10, vsArmorDmg: -8, magazine: -4 } }
      ],
      grip: [
        { name: "타이탄", lv: 4, fx: { armorPen: 6, adsRange: -12 } },
        { name: "스내퍼", lv: 4, fx: { vsArmorDmg: 9, range: -14 } },
        { name: "손폴", lv: 4, fx: { adsRange: 17, armorPen: -4 } },
        { name: "벤데타", lv: 5, fx: { vsArmorDmg: 10, armorPen: 8, range: -16, adsRange: -15 } },
        { name: "보텍스", lv: 5, fx: { vsArmorDmg: 10, adsRange: 20, armorPen: -5, range: -16 } }
      ]
    })
  },
  {
    id: "levi", name: "레비", set: "w",
    equip: buildEquip({
      hat: { name: "레비 우드랜드 패치", set: "w", fx: { moveSpread: -27, adsRange: 26 } },
      body: { name: "레비 우드랜드 벨트", set: "w", fx: { maxArmor: 13, pen: 11 } },
      glove: { name: "레비 우드랜드 채찍", set: "w", fx: { adsTime: -27, armorPen: 10 } },
      shoes: { name: "레비 우드랜드 부츠", set: "w", fx: { adsSpread: -27, fireRate: 13 } },
      acc1: { name: "레비 우드랜드 고양이 태그", set: "w", fx: { armorRegen: 19, view: 66 } },
      acc2: { name: "레비 우드랜드 라디오", set: "w", fx: { maxHp: 13, runNoise: -26 } }
    }),
    weapons: weaponSlots({
      muzzle: [
        { name: "닉스", lv: 4, fx: { vsArmorDmg: 9, vsHpDmg: -7 } },
        { name: "잉클라인", lv: 4, fx: { pen: 4, magazine: -4 } },
        { name: "황혼", lv: 4, fx: { vsHpDmg: 9, vsArmorDmg: -7 } },
        { name: "스네어포인트", lv: 5, fx: { vsArmorDmg: 10, pen: 5, vsHpDmg: -8, magazine: -3 } },
        { name: "폭풍", lv: 5, fx: { vsHpDmg: 10, pen: 5, vsArmorDmg: -8, magazine: -3 } }
      ],
      scope: [
        { name: "사이클론", lv: 4, fx: { adsRange: 17, adsTime: 14 } },
        { name: "블링크", lv: 4, fx: { fireRate: 9, vsHpDmg: -7 } },
        { name: "스크림베일", lv: 4, fx: { adsTime: -14, adsRange: -12 } },
        { name: "드리즐네스트", lv: 5, fx: { fireRate: 10, adsRange: 20, vsHpDmg: -8, adsTime: 15 } },
        { name: "마그마", lv: 5, fx: { fireRate: 10, adsTime: -15, vsHpDmg: -8, adsRange: -15 } }
      ],
      spring: [
        { name: "토네이도", lv: 4, fx: { adsTime: -14, reload: 9 } },
        { name: "스킨터", lv: 4, fx: { adsRange: 17, fireRate: -7 } },
        { name: "횃불", lv: 4, fx: { reload: -9, adsTime: 14 } },
        { name: "피락시스", lv: 5, fx: { adsTime: -15, adsRange: 20, fireRate: -8, reload: 10 } },
        { name: "토기", lv: 5, fx: { reload: -10, adsRange: 20, fireRate: -8, adsTime: 15 } }
      ],
      grip: [
        { name: "파이어잭", lv: 4, fx: { reload: -9, vsArmorDmg: -7 } },
        { name: "오블릭스", lv: 4, fx: { magazine: 4, fireRate: -7 } },
        { name: "제우스", lv: 4, fx: { vsArmorDmg: 9, reload: 9 } },
        { name: "코드", lv: 5, fx: { reload: -10, magazine: 5, vsArmorDmg: -8, fireRate: -8 } },
        { name: "부싯돌", lv: 5, fx: { vsArmorDmg: 10, magazine: 5, fireRate: -8, reload: 10 } }
      ]
    })
  }
];
