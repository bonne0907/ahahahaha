// ゲーム状態管理 - 街アンロック（候補A）

const AREAS = [
  { id: 'shibuya',  name: '渋谷',   threshold: 0 },
  { id: 'shinjuku', name: '新宿',   threshold: 500000 },
  { id: 'roppongi', name: '六本木', threshold: 1200000 },
];

const INITIAL_STATE = {
  week: 1,
  weeklyRevenue: 120000,
  totalRevenue: 120000,
  unlockedAreas: ['shibuya'],
  currentArea: 'shibuya',
};

let _state;
try {
  _state = JSON.parse(localStorage.getItem('mente_state')) || { ...INITIAL_STATE };
} catch (e) {
  _state = { ...INITIAL_STATE };
}

const _listeners = [];

function getState() {
  return { ..._state };
}

// 売上加算＋アンロック判定
function updateRevenue(amount) {
  _state.weeklyRevenue += amount;
  _state.totalRevenue  += amount;

  AREAS.forEach(area => {
    if (
      _state.totalRevenue >= area.threshold &&
      !_state.unlockedAreas.includes(area.id)
    ) {
      _state.unlockedAreas.push(area.id);
    }
  });

  _persist();
  _emit();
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

// デバッグ用リセット
function resetState() {
  _state = { ...INITIAL_STATE };
  _persist();
  _emit();
}

window.gameState = { getState, updateRevenue, subscribe, resetState, AREAS };
