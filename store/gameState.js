// ゲーム状態管理 - 街アンロック

const AREAS = [
  {
    id: 'shibuya',
    name: '渋谷',
    cond: { revenue: 0, visits: 0 },           // 初期解放
  },
  {
    id: 'shinjuku',
    name: '新宿',
    cond: { revenue: 500000, visits: 30 },      // 累計50万 + 来店30回
  },
  {
    id: 'roppongi',
    name: '六本木',
    cond: { revenue: 1200000, visits: 80 },     // 累計120万 + 来店80回
  },
];

const INITIAL_STATE = {
  week:          1,
  weeklyRevenue: 120000,
  totalRevenue:  120000,
  totalVisits:   15,           // ダミー初期値
  unlockedAreas: ['shibuya'],
  currentArea:   'shibuya',
  newlyUnlocked: [],           // アンロック通知キュー（toast用）
};

let _state;
try {
  const saved = JSON.parse(localStorage.getItem('mente_state'));
  // 旧フォーマット（threshold）との互換
  _state = saved ? { newlyUnlocked: [], totalVisits: 0, ...saved } : { ...INITIAL_STATE };
} catch (e) {
  _state = { ...INITIAL_STATE };
}

const _listeners = [];

function getState() {
  return { ..._state, newlyUnlocked: [..._state.newlyUnlocked] };
}

// アンロック条件チェック（内部）
function _checkUnlock() {
  AREAS.forEach(area => {
    if (_state.unlockedAreas.includes(area.id)) return;
    if (
      _state.totalRevenue >= area.cond.revenue &&
      _state.totalVisits  >= area.cond.visits
    ) {
      _state.unlockedAreas.push(area.id);
      _state.newlyUnlocked.push(area.id);  // toastキューに積む
    }
  });
}

// 売上加算
function updateRevenue(amount) {
  _state.weeklyRevenue += amount;
  _state.totalRevenue  += amount;
  _checkUnlock();
  _persist();
  _emit();
}

// 来店記録（複数回まとめて可）
function recordVisit(count = 1) {
  _state.totalVisits += count;
  _checkUnlock();
  _persist();
  _emit();
}

// 週次進行（週末処理・売上リセット）
function advanceWeek() {
  _state.week         += 1;
  _state.weeklyRevenue = 0;
  _persist();
  _emit();
}

// toast表示後に呼ぶ（通知消費）
function clearNewlyUnlocked() {
  _state.newlyUnlocked = [];
  _persist();
}

function _persist() {
  try { localStorage.setItem('mente_state', JSON.stringify(_state)); } catch (_) {}
}

function subscribe(fn) {
  _listeners.push(fn);
  return () => _listeners.splice(_listeners.indexOf(fn), 1);
}

function _emit() {
  _listeners.forEach(fn => fn(getState()));
}

function resetState() {
  _state = { ...INITIAL_STATE };
  _persist();
  _emit();
}

window.gameState = {
  getState,
  updateRevenue,
  recordVisit,
  advanceWeek,
  clearNewlyUnlocked,
  subscribe,
  resetState,
  AREAS,
};
