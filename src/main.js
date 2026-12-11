// Main Application Controller
// Vanguard Indoor Spatial Navigation System
// Multi-Floor A* Pathfinding with Light Aesthetic and Sharp CAD Edges

import './style.css';
import { FLOORS, ROOM_INDEX, BUILDING_INFO } from './data/buildingData.js';
import { findPath } from './algorithms/pathfinder.js';
import { FloorPlanRenderer } from './components/mapRenderer.js';
import { IsometricBuildingView } from './components/isometricView.js';

// Application State
const state = {
  startRoom: null,
  endRoom: null,
  currentFloor: 4,
  algorithm: 'astar',
  accessibleOnly: false,
  viewMode: '2d',
  routeResult: null,
};

// Flatten all rooms for global search
const ALL_ROOMS = [];
FLOORS.forEach((floor) => {
  floor.rooms.forEach((room) => {
    ALL_ROOMS.push(room);
  });
});

// DOM Elements
const elements = {
  inputStart: document.getElementById('input-start-room'),
  inputEnd: document.getElementById('input-end-room'),
  dropdownStart: document.getElementById('dropdown-start'),
  dropdownEnd: document.getElementById('dropdown-end'),
  btnClearStart: document.getElementById('btn-clear-start'),
  btnClearEnd: document.getElementById('btn-clear-end'),
  btnSwap: document.getElementById('btn-swap-locations'),
  btnCalcRoute: document.getElementById('btn-calc-route'),
  btnResetRoute: document.getElementById('btn-reset-route'),
  metricsContainer: document.getElementById('metrics-container'),
  metricDist: document.getElementById('metric-dist'),
  metricTime: document.getElementById('metric-time'),
  metricFloors: document.getElementById('metric-floors'),
  stepsList: document.getElementById('steps-list'),
  stepsCountBadge: document.getElementById('steps-count-badge'),
  btnRandomRoute: document.getElementById('btn-random-route'),
  floorTabs: document.querySelectorAll('.floor-tab-btn'),
  viewMode2d: document.getElementById('view-mode-2d'),
  viewMode3d: document.getElementById('view-mode-3d'),
  mapContainer: document.getElementById('map-container'),
  isoContainer: document.getElementById('iso-container'),
};

// Viewers
let mapRenderer = null;
let isoRenderer = null;

function initApp() {
  // Initialize 2D Blueprint Map Renderer
  mapRenderer = new FloorPlanRenderer(elements.mapContainer, {
    initialFloor: state.currentFloor,
    onRoomSelect: (room, action) => {
      handleRoomSelectFromMap(room, action);
    },
  });

  // Initialize 3D Isometric View
  isoRenderer = new IsometricBuildingView(elements.isoContainer, {
    initialFloor: state.currentFloor,
    onFloorSelect: (floorLevel) => {
      setFloor(floorLevel);
      setViewMode('2d');
    },
  });

  setupEventListeners();

  // Load a welcoming initial default route (Classroom 445 -> Central Hall 448)
  setStartRoom(ROOM_INDEX['room-445']); 
  setEndRoom(ROOM_INDEX['room-448']);   
  calculateRoute();
}

function setupEventListeners() {
  // Search Autocomplete for Start & End
  setupAutocomplete(elements.inputStart, elements.dropdownStart, (room) => {
    setStartRoom(room);
    if (state.endRoom) calculateRoute();
  });

  setupAutocomplete(elements.inputEnd, elements.dropdownEnd, (room) => {
    setEndRoom(room);
    if (state.startRoom) calculateRoute();
  });

  // Clear buttons
  elements.btnClearStart?.addEventListener('click', () => {
    setStartRoom(null);
  });

  elements.btnClearEnd?.addEventListener('click', () => {
    setEndRoom(null);
  });

  // Swap Locations
  elements.btnSwap?.addEventListener('click', () => {
    const temp = state.startRoom;
    state.startRoom = state.endRoom;
    state.endRoom = temp;

    elements.inputStart.value = state.startRoom ? `${state.startRoom.number} - ${state.startRoom.name}` : '';
    elements.inputEnd.value = state.endRoom ? `${state.endRoom.number} - ${state.endRoom.name}` : '';

    if (state.startRoom && state.endRoom) {
      calculateRoute();
    } else {
      clearRoute();
    }
  });

  // Calculate Route Button
  elements.btnCalcRoute?.addEventListener('click', () => {
    calculateRoute();
  });

  // Reset / Clear Route Button
  elements.btnResetRoute?.addEventListener('click', () => {
    setStartRoom(null);
    setEndRoom(null);
    clearRoute();
  });

  // Floor Tabs
  elements.floorTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const fl = parseInt(tab.dataset.floor, 10);
      setFloor(fl);
    });
  });

  // View Mode Toggles (2D vs 3D)
  elements.viewMode2d?.addEventListener('click', () => setViewMode('2d'));
  elements.viewMode3d?.addEventListener('click', () => setViewMode('3d'));

  // Demo Random Route Button
  elements.btnRandomRoute?.addEventListener('click', () => {
    const idx1 = Math.floor(Math.random() * ALL_ROOMS.length);
    let idx2 = Math.floor(Math.random() * ALL_ROOMS.length);
    while (idx2 === idx1) {
      idx2 = Math.floor(Math.random() * ALL_ROOMS.length);
    }

    setStartRoom(ALL_ROOMS[idx1]);
    setEndRoom(ALL_ROOMS[idx2]);
    calculateRoute();
  });
}

// Room Selection & Autocomplete
function setupAutocomplete(inputEl, dropdownEl, onSelect) {
  if (!inputEl || !dropdownEl) return;

  function renderDropdown(items) {
    if (items.length === 0) {
      dropdownEl.innerHTML = `<div class="dropdown-item" style="color: var(--text-muted); cursor: default;">No matching rooms found</div>`;
      dropdownEl.classList.add('active');
      return;
    }

    dropdownEl.innerHTML = items.slice(0, 8).map((room) => `
      <div class="dropdown-item" data-room-id="${room.id}">
        <div class="dropdown-item-info">
          <span class="dropdown-item-title">${room.name}</span>
          <span class="dropdown-item-sub">Level ${room.floor} • ${room.category} • Capacity: ${room.capacity}</span>
        </div>
        <span class="dropdown-item-badge">${room.number}</span>
      </div>
    `).join('');

    dropdownEl.querySelectorAll('.dropdown-item[data-room-id]').forEach((item) => {
      item.addEventListener('click', () => {
        const r = ROOM_INDEX[item.dataset.roomId];
        if (r) {
          onSelect(r);
          dropdownEl.classList.remove('active');
        }
      });
    });

    dropdownEl.classList.add('active');
  }

  inputEl.addEventListener('focus', () => {
    const q = inputEl.value.trim().toLowerCase();
    const filtered = filterRooms(q);
    renderDropdown(filtered);
  });

  inputEl.addEventListener('input', () => {
    const q = inputEl.value.trim().toLowerCase();
    const filtered = filterRooms(q);
    renderDropdown(filtered);
  });

  document.addEventListener('click', (e) => {
    if (!inputEl.contains(e.target) && !dropdownEl.contains(e.target)) {
      dropdownEl.classList.remove('active');
    }
  });
}

function filterRooms(query) {
  if (!query) return ALL_ROOMS;
  return ALL_ROOMS.filter((room) => {
    return (
      room.number.toLowerCase().includes(query) ||
      room.name.toLowerCase().includes(query) ||
      room.category.toLowerCase().includes(query) ||
      (room.tags && room.tags.some((t) => t.toLowerCase().includes(query)))
    );
  });
}

function setStartRoom(room) {
  state.startRoom = room;
  if (elements.inputStart) {
    elements.inputStart.value = room ? `${room.number} - ${room.name}` : '';
  }
  if (mapRenderer) {
    mapRenderer.startRoomId = room ? room.id : null;
    if (room && room.floor !== state.currentFloor) {
      setFloor(room.floor);
    } else {
      mapRenderer.renderFloor(state.currentFloor);
    }
  }
}

function setEndRoom(room) {
  state.endRoom = room;
  if (elements.inputEnd) {
    elements.inputEnd.value = room ? `${room.number} - ${room.name}` : '';
  }
  if (mapRenderer) {
    mapRenderer.endRoomId = room ? room.id : null;
    mapRenderer.renderFloor(state.currentFloor);
  }
}

function handleRoomSelectFromMap(room, forcedAction = null) {
  if (forcedAction === 'start') {
    setStartRoom(room);
    if (state.endRoom) {
      calculateRoute();
    }
    return;
  }

  if (forcedAction === 'end') {
    setEndRoom(room);
    if (state.startRoom) {
      calculateRoute();
    }
    return;
  }

  if (forcedAction === 'clear') {
    if (state.startRoom && state.startRoom.id === room.id) {
      setStartRoom(null);
    }
    if (state.endRoom && state.endRoom.id === room.id) {
      setEndRoom(null);
    }
    if (!state.startRoom || !state.endRoom) {
      clearRoute();
    } else {
      calculateRoute();
    }
    return;
  }

  // Fallback
  if (!state.startRoom) {
    setStartRoom(room);
  } else {
    setEndRoom(room);
    calculateRoute();
  }
}

function setFloor(floorLevel) {
  state.currentFloor = floorLevel;
  if (mapRenderer) mapRenderer.setFloor(floorLevel);
  if (isoRenderer) isoRenderer.setFloor(floorLevel);

  elements.floorTabs.forEach((tab) => {
    const fl = parseInt(tab.dataset.floor, 10);
    tab.classList.toggle('active', fl === floorLevel);
  });
}

function setViewMode(mode) {
  state.viewMode = mode;
  if (mode === '2d') {
    if (elements.mapContainer) elements.mapContainer.style.display = 'block';
    if (elements.isoContainer) elements.isoContainer.style.display = 'none';
    elements.viewMode2d?.classList.add('active');
    elements.viewMode3d?.classList.remove('active');
  } else {
    if (elements.mapContainer) elements.mapContainer.style.display = 'none';
    if (elements.isoContainer) elements.isoContainer.style.display = 'block';
    elements.viewMode3d?.classList.add('active');
    elements.viewMode2d?.classList.remove('active');
    if (isoRenderer) isoRenderer.render();
  }
}

// Path Calculation Core
function calculateRoute() {
  if (!state.startRoom || !state.endRoom) {
    return;
  }

  if (state.startRoom.id === state.endRoom.id) {
    alert('Start and Destination locations must be different rooms.');
    return;
  }

  const result = findPath(state.startRoom.id, state.endRoom.id, state.algorithm, {
    accessibleOnly: state.accessibleOnly,
  });

  if (!result.success) {
    alert(result.error || 'No navigable route found.');
    return;
  }

  state.routeResult = result;

  // Pass route to both viewers
  if (mapRenderer) mapRenderer.setRoute(result, state.startRoom.id, state.endRoom.id);
  if (isoRenderer) isoRenderer.setRoute(result);

  // Jump to start room floor
  setFloor(state.startRoom.floor);

  // Update Floor Tabs route indicators
  updateFloorIndicators(result);

  // Update Metrics Summary
  displayMetrics(result);

  // Render Step Guidance
  renderStepGuidance(result);

  // Center view on route
  setTimeout(() => {
    if (mapRenderer) mapRenderer.centerOnRoute();
  }, 100);
}

function clearRoute() {
  state.routeResult = null;
  if (mapRenderer) mapRenderer.clearRoute();
  if (isoRenderer) isoRenderer.clearRoute();

  if (elements.metricsContainer) elements.metricsContainer.style.display = 'none';
  if (elements.stepsCountBadge) elements.stepsCountBadge.textContent = '';
  if (elements.stepsList) {
    elements.stepsList.innerHTML = `
      <div class="empty-state-card">
        <div class="empty-state-icon">🧭</div>
        <div class="empty-state-title">No Route Active</div>
        <div class="empty-state-sub">
          Click any room on the blueprint to set as Start Point or End Point, or search above.
        </div>
      </div>
    `;
  }

  elements.floorTabs.forEach((tab) => {
    const dot = tab.querySelector('.floor-route-indicator');
    if (dot) dot.style.display = 'none';
  });
}

function updateFloorIndicators(routeResult) {
  const activeFloors = new Set(routeResult.floorSegments.map((s) => s.floor));
  elements.floorTabs.forEach((tab) => {
    const fl = parseInt(tab.dataset.floor, 10);
    const dot = tab.querySelector('.floor-route-indicator');
    if (dot) {
      dot.style.display = activeFloors.has(fl) ? 'inline-block' : 'none';
    }
  });
}

function displayMetrics(result) {
  if (!elements.metricsContainer) return;
  elements.metricsContainer.style.display = 'block';

  if (elements.metricDist) elements.metricDist.textContent = `${result.totalDistanceMeters}`;

  const minutes = Math.floor(result.estimatedTimeSec / 60);
  const seconds = result.estimatedTimeSec % 60;
  if (elements.metricTime) {
    elements.metricTime.textContent = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
  }

  const floorChanges = Math.max(0, result.floorSegments.length - 1);
  if (elements.metricFloors) {
    elements.metricFloors.textContent = floorChanges > 0 ? `${floorChanges}` : 'Direct';
  }
}

function renderStepGuidance(result) {
  const steps = result.instructions;
  if (elements.stepsCountBadge) {
    elements.stepsCountBadge.textContent = `(${steps.length} steps)`;
  }

  let html = '';
  steps.forEach((step, idx) => {
    let cardClass = '';
    if (step.type === 'depart') cardClass = 'start';
    else if (step.type === 'arrive') cardClass = 'destination';
    else if (step.type === 'floor-transfer') cardClass = 'transfer';

    html += `
      <div class="step-card ${cardClass}" data-step-index="${idx}" tabindex="0">
        <div class="step-number-box">${step.index}</div>
        <div class="step-content">
          <div class="step-header-row">
            <span class="step-title">${step.title}</span>
            <span class="step-floor-badge">FL.0${step.floor}</span>
          </div>
          <div class="step-desc">${step.description}</div>
          <div class="step-dist-meta">
            ${step.distanceMeters > 0 ? `Walk distance: ${step.distanceMeters} m` : 'Waypoint departure'}
          </div>
        </div>
      </div>
    `;
  });

  if (elements.stepsList) {
    elements.stepsList.innerHTML = html;

    // Click step to focus on map
    elements.stepsList.querySelectorAll('.step-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.dataset.stepIndex, 10);
        focusStep(idx);
      });
    });
  }
}

function focusStep(stepIndex) {
  if (!state.routeResult) return;
  const step = state.routeResult.instructions[stepIndex];
  if (!step) return;

  if (elements.stepsList) {
    elements.stepsList.querySelectorAll('.step-card').forEach((c, i) => {
      c.classList.toggle('active', i === stepIndex);
    });
  }

  // Switch to 2D view if in 3D
  setViewMode('2d');

  // Change to step's floor
  setFloor(step.floor);

  // Focus node
  if (mapRenderer) {
    mapRenderer.focusNode(step.node);
  }
}

// Start application when DOM is ready
window.addEventListener('DOMContentLoaded', () => {
  initApp();
});
