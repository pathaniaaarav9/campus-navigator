// High-precision Architectural Floor Plan Renderer
// SVG-based vector rendering with pan/zoom, room interactions, and dynamic animated route paths

import { FLOORS, VERTICAL_CONNECTORS, BUILDING_INFO, BALCONY_ZONES } from '../data/buildingData.js';

export class FloorPlanRenderer {
  constructor(containerElement, options = {}) {
    this.container = containerElement;
    this.currentFloor = options.initialFloor || 1;
    this.onRoomSelect = options.onRoomSelect || (() => {});
    this.onRoomHover = options.onRoomHover || (() => {});

    // Pan & Zoom state
    this.scale = 1.0;
    this.panX = 0;
    this.panY = 0;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;

    // Active route & pins
    this.activeRoute = null;
    this.activeStepIndex = null;
    this.startRoomId = null;
    this.endRoomId = null;
    this.walkerState = null; // { x, y, angle, floor }

    this.init();
  }

  init() {
    this.container.innerHTML = `
      <div class="map-viewport" id="map-viewport">
        <svg id="building-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid meet">
          <defs>
            <!-- Architectural Hatching Pattern (Light warm neutral) -->
            <pattern id="arch-hatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#E5DFD5" stroke-width="1.2" />
            </pattern>
            <!-- Light Grid Pattern -->
            <pattern id="blueprint-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ECE7DE" stroke-width="0.8" />
              <path d="M 200 0 L 0 0 0 200" fill="none" stroke="#E2DDD2" stroke-width="1.4" />
            </pattern>
            <!-- Balcony Open Sky Void Hatching -->
            <pattern id="balcony-hatch" width="10" height="10" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="10" stroke="#CBD5E1" stroke-width="1.5" />
            </pattern>
            <!-- Marker Arrows for Route -->
            <marker id="route-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 1 1 L 9 5 L 1 9 z" fill="#D97706" />
            </marker>
          </defs>
          <g id="map-transform-group">
            <!-- Background & Cad Grid -->
            <rect x="0" y="0" width="1000" height="620" fill="url(#blueprint-grid)" class="map-bg-grid" />
            
            <!-- Outer Building Walls -->
            <g id="layer-building-shell"></g>
            
            <!-- Balcony Open Lightwells Layer -->
            <g id="layer-balconies"></g>

            <!-- Corridor Network Lines -->
            <g id="layer-corridors"></g>

            <!-- Rooms Layer -->
            <g id="layer-rooms"></g>

            <!-- Doors & Openings Layer -->
            <g id="layer-doors"></g>

            <!-- Vertical Connectors Layer (Stairs & Elevators) -->
            <g id="layer-connectors"></g>

            <!-- Algorithm Exploration Trace (Optional debugging) -->
            <g id="layer-exploration"></g>

            <!-- Active Navigation Route Layer -->
            <g id="layer-route"></g>

            <!-- Start / Destination Pins & Transfer Markers -->
            <g id="layer-markers"></g>

            <!-- Walker Animation Avatar -->
            <g id="layer-walker"></g>
          </g>
        </svg>

        <!-- Subtle Architectural Scale Indicator (No buttons) -->
        <div class="map-hud-controls">
          <div class="hud-scale-indicator">
            <span class="scale-bar"></span>
            <span class="scale-label">15 m</span>
          </div>
        </div>

        <!-- Room Tooltip Hover Card -->
        <div id="room-tooltip" class="room-tooltip hidden"></div>

        <!-- Room Action Popover (Anchored on Click) -->
        <div id="room-action-popover" class="room-action-popover hidden"></div>
      </div>
    `;

    this.svg = this.container.querySelector("#building-svg");
    this.transformGroup = this.container.querySelector("#map-transform-group");
    this.viewport = this.container.querySelector("#map-viewport");
    this.tooltip = this.container.querySelector("#room-tooltip");
    this.actionPopover = this.container.querySelector("#room-action-popover");
    this.selectedRoomForAction = null;

    this.attachEventListeners();
    this.renderFloor(this.currentFloor);
  }

  attachEventListeners() {
    // Mouse wheel zoom with gentle, smooth sensitivity (reduced from 15% to ~3.5%)
    this.viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const zoomFactor = e.deltaY < 0 ? 1.035 : 0.965;
      this.zoomAtPoint(e.clientX, e.clientY, zoomFactor);
    }, { passive: false });

    // Pan Dragging
    this.viewport.addEventListener("mousedown", (e) => {
      // Don't drag if clicking buttons, tooltips, or popovers
      if (e.target.closest("button") || e.target.closest(".room-tooltip") || e.target.closest(".room-action-popover")) return;
      this.isDragging = true;
      this.dragStartX = e.clientX - this.panX;
      this.dragStartY = e.clientY - this.panY;
      this.viewport.style.cursor = "grabbing";
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;
      this.panX = e.clientX - this.dragStartX;
      this.panY = e.clientY - this.dragStartY;
      this.updateTransform();
    });

    window.addEventListener("mouseup", () => {
      if (this.isDragging) {
        this.isDragging = false;
        this.viewport.style.cursor = "grab";
      }
    });

    // Touch support for mobile/trackpads
    let touchDist = 0;
    this.viewport.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        if (e.target.closest("button") || e.target.closest(".room-action-popover")) return;
        this.isDragging = true;
        this.dragStartX = e.touches[0].clientX - this.panX;
        this.dragStartY = e.touches[0].clientY - this.panY;
      } else if (e.touches.length === 2) {
        touchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    }, { passive: true });

    this.viewport.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1 && this.isDragging) {
        this.panX = e.touches[0].clientX - this.dragStartX;
        this.panY = e.touches[0].clientY - this.dragStartY;
        this.updateTransform();
      } else if (e.touches.length === 2) {
        const newDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const factor = newDist / (touchDist || 1);
        touchDist = newDist;
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        this.zoomAtPoint(midX, midY, factor);
      }
    }, { passive: true });

    this.viewport.addEventListener("touchend", () => {
      this.isDragging = false;
    });

    // Double-click to smoothly reset map view
    this.viewport.addEventListener("dblclick", () => {
      this.resetView();
    });

    // Dismiss action popover on outside click or Escape key
    this.viewport.addEventListener("click", (e) => {
      if (!e.target.closest(".room-action-popover") && !e.target.closest(".room-group")) {
        this.closeRoomActionPopover();
      }
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.closeRoomActionPopover();
        this.hideTooltip();
      }
    });
  }

  zoomAtPoint(clientX, clientY, factor) {
    const rect = this.viewport.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const newScale = Math.min(Math.max(this.scale * factor, 0.5), 4.0);
    const scaleRatio = newScale / this.scale;

    this.panX = x - (x - this.panX) * scaleRatio;
    this.panY = y - (y - this.panY) * scaleRatio;
    this.scale = newScale;

    this.updateTransform();
  }

  resetView() {
    this.scale = 1.0;
    this.panX = 0;
    this.panY = 0;
    this.updateTransform();
  }

  updateTransform() {
    this.transformGroup.setAttribute(
      "transform",
      `translate(${this.panX}, ${this.panY}) scale(${this.scale})`
    );
  }

  setFloor(floorLevel) {
    this.closeRoomActionPopover();
    this.hideTooltip();
    this.currentFloor = floorLevel;
    this.renderFloor(floorLevel);
    if (this.activeRoute) {
      this.renderRoute();
    }
  }

  renderFloor(floorLevel) {
    const floorData = FLOORS.find((f) => f.level === floorLevel);
    if (!floorData) return;

    // 1. Building Shell & Structure (Authentic Faceted Blueprint Polygon)
    const shellLayer = this.svg.querySelector("#layer-building-shell");
    shellLayer.innerHTML = `
      <!-- Main outer perimeter wall matching exact blueprint geometry -->
      <polygon points="210,45 790,45 900,310 790,480 580,480 570,580 430,580 420,480 220,480 60,310" 
               fill="#FAF8F5" stroke="#1C1917" stroke-width="4" stroke-linejoin="round" />
      <polygon points="213,51 787,51 893,310 787,474 577,474 567,574 433,574 423,474 223,474 67,310" 
               fill="none" stroke="#D1CAC0" stroke-width="1.5" stroke-linejoin="round" />
      
      <!-- Architectural boundary markers (Apex crosshairs) -->
      <path d="M 45 310 L 75 310 M 60 295 L 60 325" stroke="#78716C" stroke-width="1.5" />
      <path d="M 885 310 L 915 310 M 900 295 L 900 325" stroke="#78716C" stroke-width="1.5" />
      <path d="M 500 565 L 500 595 M 485 580 L 515 580" stroke="#78716C" stroke-width="1.5" />
      
      <!-- Floor Level Stamp Badge in Top Right -->
      <g transform="translate(860, 48)">
        <rect x="0" y="0" width="85" height="28" fill="#1C1917" />
        <text x="42.5" y="18" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="12" font-weight="700" text-anchor="middle" letter-spacing="1">
          ${floorData.shortName}
        </text>
      </g>
    `;

    // 2. Balconies (Open-to-sky non-walkable zones)
    const balconyLayer = this.svg.querySelector("#layer-balconies");
    let balconySvg = "";
    (BALCONY_ZONES || []).forEach((b) => {
      balconySvg += `
        <g class="balcony-zone" transform="translate(${b.x}, ${b.y})">
          <rect x="0" y="0" width="${b.width}" height="${b.height}" 
                fill="url(#balcony-hatch)" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3, 3" />
          <text x="${b.width / 2}" y="${b.height / 2 - 8}" 
                fill="#64748B" font-family="'Space Mono', monospace" font-size="8.5" font-weight="700" text-anchor="middle">
            BALCONY
          </text>
          <text x="${b.width / 2}" y="${b.height / 2 + 6}" 
                fill="#94A3B8" font-family="'Space Mono', monospace" font-size="7" font-weight="600" text-anchor="middle">
            OPEN AIR
          </text>
          <text x="${b.width / 2}" y="${b.height / 2 + 18}" 
                fill="#EF4444" font-family="'Space Mono', monospace" font-size="6.5" font-weight="700" text-anchor="middle">
            NO ENTRY
          </text>
        </g>
      `;
    });
    if (balconyLayer) balconyLayer.innerHTML = balconySvg;

    // 3. Corridors (North & South spines + 3 cross Routes + Outer wings)
    const corridorLayer = this.svg.querySelector("#layer-corridors");
    corridorLayer.innerHTML = `
      <!-- Walking corridors tinted architectural floor fill -->
      <path d="
        M 210 170 L 790 170
        M 210 360 L 790 360
        M 420 170 L 420 360
        M 595 170 L 595 360
        M 760 170 L 760 360
        M 210 170 L 130 200 L 80 310 L 210 360
        M 790 170 L 860 310 L 790 360
        M 440 360 L 440 490
        M 555 360 L 555 490
      " fill="none" stroke="#ECE7DE" stroke-width="26" stroke-linecap="round" stroke-linejoin="round" />
      
      <!-- Corridor Centerline guide -->
      <path d="
        M 210 170 L 790 170
        M 210 360 L 790 360
        M 420 170 L 420 360
        M 595 170 L 595 360
        M 760 170 L 760 360
        M 210 170 L 130 200 L 80 310 L 210 360
        M 790 170 L 860 310 L 790 360
      " fill="none" stroke="#D1CAC0" stroke-width="1.2" stroke-dasharray="4, 4" />

      <!-- Route Pass-through Corridor Indicators -->
      <g transform="translate(420, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R1</text>
      </g>
      <g transform="translate(595, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R2</text>
      </g>
      <g transform="translate(760, 265)">
        <rect x="-14" y="-8" width="28" height="16" fill="#FEF3C7" stroke="#D97706" stroke-width="1" rx="2" />
        <text x="0" y="3" fill="#92400E" font-family="'Space Mono', monospace" font-size="7.5" font-weight="700" text-anchor="middle">R3</text>
      </g>
    `;

    // 3. Rooms
    const roomLayer = this.svg.querySelector("#layer-rooms");
    const doorLayer = this.svg.querySelector("#layer-doors");
    let roomSvg = "";
    let doorSvg = "";

    floorData.rooms.forEach((room) => {
      const isStart = this.startRoomId === room.id;
      const isEnd = this.endRoomId === room.id;

      // Color palette for room types (Strictly warm neutrals, amber, terracotta, olive - ZERO purple/blue)
      let roomFill = "#FFFFFF";
      let badgeColor = "#78716C";
      if (room.category === "Lab") {
        roomFill = "#F4F7F2"; // Pale sage tint
        badgeColor = "#2F6A3B";
      } else if (room.category === "Classroom") {
        roomFill = "#FBF8F1"; // Warm parchment
        badgeColor = "#B45309";
      } else if (room.category === "Amenity") {
        roomFill = "#FEF9EC"; // Warm honey tint
        badgeColor = "#D97706";
      } else if (room.category === "Office") {
        roomFill = "#F7F5F0"; // Warm linen
        badgeColor = "#57534E";
      } else if (room.category === "Services") {
        roomFill = "#FAF5EC"; // Warm sandstone
        badgeColor = "#854D0E";
      } else if (room.category === "Restroom") {
        roomFill = "#F2EFE9"; // Cool warm-stone
        badgeColor = "#78716C";
      }

      let strokeColor = "#292524";
      let strokeWidth = 2;
      if (isStart) {
        strokeColor = "#15803D"; // Sharp green
        strokeWidth = 3;
        roomFill = "#DCFCE7"; // Light pastel green
      } else if (isEnd) {
        strokeColor = "#991B1B"; // Sharp red
        strokeWidth = 3;
        roomFill = "#FEE2E2"; // Light pastel red
      }

      roomSvg += `
        <g class="room-group ${isStart ? "room-start" : ""} ${isEnd ? "room-destination" : ""}" 
           data-room-id="${room.id}" data-room-num="${room.number}"
           tabindex="0" role="button" aria-label="${room.name}">
          <!-- Room Footprint -->
          <rect x="${room.x}" y="${room.y}" width="${room.width}" height="${room.height}" 
                fill="${roomFill}" stroke="${strokeColor}" stroke-width="${strokeWidth}" 
                class="room-box" />

          <!-- Architectural Technical Room Code Badge (Light Sharp Corner Tag) -->
          <rect x="${room.x}" y="${room.y}" width="${Math.min(50, room.width)}" height="20" 
                fill="${isStart ? "#BBF7D0" : isEnd ? "#FECACA" : "#EFEAE1"}" 
                stroke="${isStart ? "#15803D" : isEnd ? "#991B1B" : "#D8D2C6"}" stroke-width="1" />
          <text x="${room.x + 6}" y="${room.y + 14}" 
                fill="${isStart ? "#14532D" : isEnd ? "#7F1D1D" : "#292524"}" 
                font-family="'Space Mono', monospace" font-size="11" font-weight="700">
            ${room.number}
          </text>

          <!-- Room Title & Category Text (Truncated if room is narrow) -->
          <text x="${room.x + (room.width < 80 ? room.width / 2 : 10)}" 
                y="${room.y + (room.width < 80 ? 55 : 38)}" 
                fill="#1C1917" font-family="'Plus Jakarta Sans', -apple-system, sans-serif" 
                font-size="${room.width < 80 ? 10 : 11.5}" font-weight="700"
                text-anchor="${room.width < 80 ? 'middle' : 'start'}">
            ${this.formatRoomLabel(room.name, room.width)}
          </text>

          <text x="${room.x + (room.width < 80 ? room.width / 2 : 10)}" 
                y="${room.y + (room.width < 80 ? 70 : 54)}" 
                fill="#78716C" font-family="'Space Mono', monospace" 
                font-size="9.5" font-weight="500"
                text-anchor="${room.width < 80 ? 'middle' : 'start'}">
            ${room.category.toUpperCase()} • ${room.capacity}P
          </text>
        </g>
      `;

      // Render architectural door opening marker
      if (room.door) {
        doorSvg += this.renderDoorOpening(room.door.x, room.door.y, room);
      }
      if (room.additionalDoors) {
        room.additionalDoors.forEach((door) => {
          doorSvg += this.renderDoorOpening(door.x, door.y, room);
        });
      }
    });

    roomLayer.innerHTML = roomSvg;
    doorLayer.innerHTML = doorSvg;

    // 4. Vertical Connectors (Stairs & Elevators)
    const connectorLayer = this.svg.querySelector("#layer-connectors");
    let connectorSvg = "";

    VERTICAL_CONNECTORS.forEach((vc) => {
      const isStair = vc.type === "stairs";
      const boxSize = 44;
      const x = vc.x - boxSize / 2;
      const y = vc.y - boxSize / 2;

      connectorSvg += `
        <g class="vertical-connector-group" data-connector-id="${vc.id}" transform="translate(${x}, ${y})">
          <!-- Sharp Technical Housing -->
          <rect x="0" y="0" width="${boxSize}" height="${boxSize}" fill="#FFFFFF" stroke="#1C1917" stroke-width="2" />
          <rect x="2" y="2" width="${boxSize - 4}" height="${boxSize - 4}" fill="${isStair ? "#FEF3C7" : "#F3F4F6"}" stroke="#D1CAC0" stroke-width="1" />
          
          ${isStair ? `
            <!-- Sharp Architectural Stair Step Tread Graphics -->
            <path d="M 6 36 L 14 36 L 14 28 L 22 28 L 22 20 L 30 20 L 30 12 L 38 12" fill="none" stroke="#B45309" stroke-width="2.5" />
            <text x="22" y="40" fill="#92400E" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">STAIRS</text>
          ` : `
            <!-- Sharp Architectural Elevator Graphic -->
            <rect x="10" y="8" width="24" height="26" fill="none" stroke="#374151" stroke-width="2" />
            <path d="M 22 12 L 18 16 M 22 12 L 26 16 M 22 12 L 22 20" stroke="#B45309" stroke-width="1.8" />
            <path d="M 22 28 L 18 24 M 22 28 L 26 24 M 22 28 L 22 20" stroke="#B45309" stroke-width="1.8" />
            <text x="22" y="40" fill="#1F2937" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">ELEV</text>
          `}
          <!-- Connector Code Badge -->
          <rect x="-6" y="-6" width="22" height="13" fill="#1C1917" />
          <text x="5" y="4" fill="#FFFFFF" font-family="'Space Mono', monospace" font-size="8" font-weight="700" text-anchor="middle">${vc.code}</text>
        </g>
      `;
    });

    connectorLayer.innerHTML = connectorSvg;

    // Attach click and hover events to newly rendered rooms
    this.attachRoomInteractions();
  }

  renderDoorOpening(x, y, room) {
    // Sharp architectural threshold line & opening mark
    return `
      <g class="door-marker" transform="translate(${x}, ${y})">
        <circle cx="0" cy="0" r="4" fill="#D97706" stroke="#1C1917" stroke-width="1.5" />
        <rect x="-6" y="-2" width="12" height="4" fill="#1C1917" />
      </g>
    `;
  }

  formatRoomLabel(name, width) {
    if (width < 80) return name.split(" ")[0];
    if (name.length > 24) return name.substring(0, 22) + "…";
    return name;
  }

  attachRoomInteractions() {
    const roomElements = this.svg.querySelectorAll(".room-group");
    roomElements.forEach((el) => {
      const roomId = el.dataset.roomId;
      const floorData = FLOORS.find((f) => f.level === this.currentFloor);
      const room = floorData?.rooms.find((r) => r.id === roomId);

      el.addEventListener("mouseenter", (e) => {
        if (!room) return;
        if (this.selectedRoomForAction?.id !== room.id) {
          this.showTooltip(e, room);
          this.onRoomHover(room);
        }
      });

      el.addEventListener("mousemove", (e) => {
        if (this.selectedRoomForAction?.id !== room.id) {
          this.positionTooltip(e);
        }
      });

      el.addEventListener("mouseleave", () => {
        this.hideTooltip();
      });

      el.addEventListener("click", (e) => {
        e.stopPropagation();
        if (room) {
          this.hideTooltip();
          this.openRoomActionPopover(room, e.clientX, e.clientY);
        }
      });
    });
  }

  openRoomActionPopover(room, clientX, clientY) {
    this.selectedRoomForAction = room;
    const isStart = this.startRoomId === room.id;
    const isEnd = this.endRoomId === room.id;

    this.actionPopover.innerHTML = `
      <div class="popover-card">
        <div class="popover-header">
          <div class="popover-header-title">
            <span class="popover-code">[ROOM ${room.number}]</span>
            <span class="popover-floor">FL.0${room.floor}</span>
          </div>
          <button type="button" class="popover-close-btn" id="btn-close-popover" title="Close" aria-label="Close">✕</button>
        </div>

        <div class="popover-body">
          <div class="popover-room-title">${room.name}</div>
          <div class="popover-room-cat">${room.category.toUpperCase()} • CAPACITY ${room.capacity}</div>
        </div>

        <div class="popover-actions-container">
          <button type="button" class="btn-point-start ${isStart ? 'is-active-point' : ''}" data-action="start">
            <span class="point-dot"></span>
            <span>SET AS START POINT</span>
          </button>

          <button type="button" class="btn-point-end ${isEnd ? 'is-active-point' : ''}" data-action="end">
            <span class="point-dot"></span>
            <span>SET AS END POINT</span>
          </button>

          ${isStart || isEnd ? `
            <button type="button" class="btn-point-clear" data-action="clear">
              <span>✕ CLEAR POINT</span>
            </button>
          ` : ''}
        </div>
      </div>
    `;

    this.actionPopover.classList.remove("hidden");
    this.positionPopover(clientX, clientY);

    // Attach option event listeners
    this.actionPopover.querySelector("#btn-close-popover")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.closeRoomActionPopover();
    });

    this.actionPopover.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const action = btn.dataset.action;
        this.closeRoomActionPopover();
        this.onRoomSelect(room, action);
      });
    });
  }

  closeRoomActionPopover() {
    if (this.actionPopover) {
      this.actionPopover.classList.add("hidden");
      this.actionPopover.innerHTML = "";
    }
    this.selectedRoomForAction = null;
  }

  positionPopover(clientX, clientY) {
    const rect = this.viewport.getBoundingClientRect();
    const popoverWidth = 320;
    const popoverHeight = 250;

    let x = clientX - rect.left + 12;
    let y = clientY - rect.top + 12;

    if (x + popoverWidth > rect.width - 12) {
      x = clientX - rect.left - popoverWidth - 12;
    }
    if (y + popoverHeight > rect.height - 12) {
      y = clientY - rect.top - popoverHeight - 12;
    }

    x = Math.max(12, Math.min(x, rect.width - popoverWidth - 12));
    y = Math.max(12, Math.min(y, rect.height - popoverHeight - 12));

    this.actionPopover.style.left = `${x}px`;
    this.actionPopover.style.top = `${y}px`;
  }

  showTooltip(e, room) {
    const isStart = this.startRoomId === room.id;
    const isEnd = this.endRoomId === room.id;

    let statusPill = "";
    if (isStart) {
      statusPill = `<span class="tooltip-badge-pill start">● START POINT</span>`;
    } else if (isEnd) {
      statusPill = `<span class="tooltip-badge-pill end">● DESTINATION</span>`;
    }

    this.tooltip.innerHTML = `
      <div class="tooltip-header">
        <span class="tooltip-code">${room.number}</span>
        <span class="tooltip-category">${room.category}</span>
        ${statusPill}
      </div>
      <div class="tooltip-title">${room.name}</div>
      <div class="tooltip-hint">👆 Click room to select Start or End Point</div>
    `;

    this.tooltip.classList.remove("hidden");
    this.positionTooltip(e);
  }

  positionTooltip(e) {
    const rect = this.viewport.getBoundingClientRect();
    let x = e.clientX - rect.left + 15;
    let y = e.clientY - rect.top + 15;

    // Prevent overflowing viewport
    if (x + 250 > rect.width) {
      x = x - 260;
    }
    if (y + 120 > rect.height) {
      y = y - 130;
    }

    this.tooltip.style.left = `${Math.max(10, x)}px`;
    this.tooltip.style.top = `${Math.max(10, y)}px`;
  }

  hideTooltip() {
    this.tooltip.classList.add("hidden");
  }

  setRoute(pathResult, startRoomId, endRoomId) {
    this.activeRoute = pathResult;
    this.startRoomId = startRoomId;
    this.endRoomId = endRoomId;

    // Re-render floor to update room border colors and then draw route
    this.renderFloor(this.currentFloor);
    this.renderRoute();
  }

  clearRoute() {
    this.closeRoomActionPopover();
    this.hideTooltip();
    this.activeRoute = null;
    this.startRoomId = null;
    this.endRoomId = null;
    this.activeStepIndex = null;
    this.walkerState = null;

    const routeLayer = this.svg.querySelector("#layer-route");
    const markersLayer = this.svg.querySelector("#layer-markers");
    const walkerLayer = this.svg.querySelector("#layer-walker");

    if (routeLayer) routeLayer.innerHTML = "";
    if (markersLayer) markersLayer.innerHTML = "";
    if (walkerLayer) walkerLayer.innerHTML = "";

    this.renderFloor(this.currentFloor);
  }

  renderRoute() {
    const routeLayer = this.svg.querySelector("#layer-route");
    const markersLayer = this.svg.querySelector("#layer-markers");
    const walkerLayer = this.svg.querySelector("#layer-walker");

    routeLayer.innerHTML = "";
    markersLayer.innerHTML = "";
    walkerLayer.innerHTML = "";

    if (!this.activeRoute || !this.activeRoute.success) return;

    // Find route segments for current floor
    const segmentsOnThisFloor = this.activeRoute.floorSegments.filter(
      (s) => s.floor === this.currentFloor
    );

    if (segmentsOnThisFloor.length === 0) {
      // Route is on another floor; show an alert banner
      markersLayer.innerHTML = `
        <g transform="translate(500, 310)">
          <rect x="-180" y="-30" width="360" height="60" fill="#FFFFFF" stroke="#D97706" stroke-width="2" />
          <text x="0" y="-5" fill="#1C1917" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" font-weight="700" text-anchor="middle">
            Route Passes Through Other Floors
          </text>
          <text x="0" y="18" fill="#78716C" font-family="'Space Mono', monospace" font-size="11" text-anchor="middle">
            Switch floor tab or follow steps to view segment
          </text>
        </g>
      `;
      return;
    }

    let routePathsSvg = "";
    let markersSvg = "";

    segmentsOnThisFloor.forEach((seg) => {
      const nodes = seg.nodes;
      if (nodes.length < 1) return;

      // Build path points
      const points = nodes.map((n) => `${n.x},${n.y}`).join(" L ");
      const d = `M ${points}`;

      // Glowing underlay & high-contrast sharp dashed navigation line
      routePathsSvg += `
        <!-- Route Glow -->
        <path d="${d}" fill="none" stroke="#FBBF24" stroke-width="9" stroke-linecap="square" opacity="0.45" />
        
        <!-- Main Route Animated Dash Line (Amber / Golden - strictly NO blue/purple) -->
        <path d="${d}" fill="none" stroke="#D97706" stroke-width="4.5" stroke-linecap="square" 
              class="animated-route-line" marker-end="url(#route-arrow)" />
      `;

      // Corridor waypoints dots along route
      nodes.forEach((n, idx) => {
        if (idx > 0 && idx < nodes.length - 1) {
          routePathsSvg += `
            <rect x="${n.x - 3.5}" y="${n.y - 3.5}" width="7" height="7" fill="#FAF5EE" stroke="#D97706" stroke-width="2" />
          `;
        }
      });

      // Entry connector badge (e.g. Arrived on this floor via Stairs from FL.01)
      if (seg.entryConnector) {
        const fromFloor = seg.entryConnector.fromFloor;
        const x = seg.entryConnector.x;
        const y = seg.entryConnector.y;
        markersSvg += `
          <g transform="translate(${x}, ${y - 35})" class="transfer-callout">
            <rect x="-85" y="-14" width="170" height="28" fill="#1C1917" stroke="#D97706" stroke-width="1.5" />
            <text x="0" y="4" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="10" font-weight="700" text-anchor="middle">
              ▲ ENTER FROM FL.0${fromFloor}
            </text>
            <polygon points="0,14 -6,22 6,22" fill="#1C1917" />
          </g>
        `;
      }

      // Exit connector badge (e.g. Take stairs up to FL.03)
      if (seg.exitConnector) {
        const toFloor = seg.exitConnector.toFloor;
        const x = seg.exitConnector.x;
        const y = seg.exitConnector.y;
        markersSvg += `
          <g transform="translate(${x}, ${y - 35})" class="transfer-callout pulse-transfer">
            <rect x="-85" y="-14" width="170" height="28" fill="#D97706" stroke="#1C1917" stroke-width="2" />
            <text x="0" y="4" fill="#FFFFFF" font-family="'Space Mono', monospace" font-size="10" font-weight="700" text-anchor="middle">
              ➔ TRANSFER TO FL.0${toFloor}
            </text>
            <polygon points="0,14 -6,22 6,22" fill="#D97706" />
          </g>
        `;
      }
    });

    routeLayer.innerHTML = routePathsSvg;

    // Check if start room is on this floor
    const startNode = this.activeRoute.pathNodes[0];
    if (startNode && startNode.floor === this.currentFloor) {
      markersSvg += `
        <!-- Start Sharp Pin Beacon (Light Shade Green) -->
        <g transform="translate(${startNode.x}, ${startNode.y})" class="map-pin pin-start">
          <!-- Pulse square -->
          <rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#22C55E" stroke-width="1.8" class="pulse-ring" />
          <!-- Main sharp square badge -->
          <rect x="-12" y="-12" width="24" height="24" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8" />
          <text x="0" y="4" fill="#15803D" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">A</text>
          
          <!-- Label card -->
          <g transform="translate(0, -28)">
            <rect x="-40" y="-12" width="80" height="20" fill="#DCFCE7" stroke="#86EFAC" stroke-width="1" />
            <text x="0" y="2" fill="#15803D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">START</text>
          </g>
        </g>
      `;
    }

    // Check if destination room is on this floor
    const endNode = this.activeRoute.pathNodes[this.activeRoute.pathNodes.length - 1];
    if (endNode && endNode.floor === this.currentFloor) {
      markersSvg += `
        <!-- Destination Sharp Pin Beacon (Light Shade Red) -->
        <g transform="translate(${endNode.x}, ${endNode.y})" class="map-pin pin-end">
          <!-- Pulse square -->
          <rect x="-18" y="-18" width="36" height="36" fill="none" stroke="#EF4444" stroke-width="1.8" class="pulse-ring" />
          <!-- Main sharp square badge -->
          <rect x="-12" y="-12" width="24" height="24" fill="#FEE2E2" stroke="#991B1B" stroke-width="1.8" />
          <text x="0" y="4" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">B</text>
          
          <!-- Label card -->
          <g transform="translate(0, -28)">
            <rect x="-44" y="-12" width="88" height="20" fill="#FEE2E2" stroke="#FCA5A5" stroke-width="1" />
            <text x="0" y="2" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">END POINT</text>
          </g>
        </g>
      `;
    }

    markersLayer.innerHTML = markersSvg;
  }

  // Focus and zoom to a specific step or node
  focusNode(node) {
    if (!node) return;
    if (node.floor !== this.currentFloor) {
      this.setFloor(node.floor);
    }

    // Center on node
    const rect = this.viewport.getBoundingClientRect();
    const targetScale = 1.6;
    this.scale = targetScale;
    this.panX = rect.width / 2 - node.x * targetScale;
    this.panY = rect.height / 2 - node.y * targetScale;
    this.updateTransform();

    // Pulse a temporary focal reticle
    const markersLayer = this.svg.querySelector("#layer-markers");
    const reticleId = "temp-step-reticle";
    const existing = markersLayer.querySelector(`#${reticleId}`);
    if (existing) existing.remove();

    const reticle = document.createElementNS("http://www.w3.org/2000/svg", "g");
    reticle.setAttribute("id", reticleId);
    reticle.setAttribute("transform", `translate(${node.x}, ${node.y})`);
    reticle.innerHTML = `
      <rect x="-24" y="-24" width="48" height="48" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="6,4" class="spin-slow" />
      <circle cx="0" cy="0" r="5" fill="#D97706" />
    `;
    markersLayer.appendChild(reticle);

    setTimeout(() => {
      if (reticle && reticle.parentNode) reticle.remove();
    }, 4500);
  }

  centerOnRoute() {
    if (!this.activeRoute || !this.activeRoute.success) {
      this.resetView();
      return;
    }

    const segments = this.activeRoute.floorSegments.filter((s) => s.floor === this.currentFloor);
    if (segments.length === 0) {
      // Jump to the floor of the first segment
      this.setFloor(this.activeRoute.pathNodes[0].floor);
      this.centerOnRoute();
      return;
    }

    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    segments.forEach((seg) => {
      seg.nodes.forEach((n) => {
        if (n.x < minX) minX = n.x;
        if (n.x > maxX) maxX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.y > maxY) maxY = n.y;
      });
    });

    const pad = 120;
    minX = Math.max(0, minX - pad);
    maxX = Math.min(1000, maxX + pad);
    minY = Math.max(0, minY - pad);
    maxY = Math.min(620, maxY + pad);

    const w = maxX - minX;
    const h = maxY - minY;

    const rect = this.viewport.getBoundingClientRect();
    const scaleX = rect.width / w;
    const scaleY = rect.height / h;
    const newScale = Math.min(Math.max(Math.min(scaleX, scaleY), 0.7), 2.5);

    const centerX = (minX + maxX) / 2;
    const centerY = (minY + maxY) / 2;

    this.scale = newScale;
    this.panX = rect.width / 2 - centerX * newScale;
    this.panY = rect.height / 2 - centerY * newScale;
    this.updateTransform();
  }

  // Update Walker Simulator Position
  updateWalkerPosition(x, y, floor, angle = 0) {
    const walkerLayer = this.svg.querySelector("#layer-walker");
    if (!walkerLayer) return;

    if (floor !== this.currentFloor) {
      walkerLayer.innerHTML = "";
      return;
    }

    walkerLayer.innerHTML = `
      <g transform="translate(${x}, ${y}) rotate(${angle})" class="walker-avatar">
        <!-- Sharp Field of View radar beam (Warm Amber) -->
        <polygon points="0,0 -30,-60 30,-60" fill="#F59E0B" opacity="0.3" />
        
        <!-- Outer sharp pulse -->
        <rect x="-16" y="-16" width="32" height="32" fill="none" stroke="#D97706" stroke-width="2" class="pulse-ring" />
        
        <!-- Walker Core Square Body -->
        <rect x="-10" y="-10" width="20" height="20" fill="#1C1917" stroke="#FFFFFF" stroke-width="2.5" />
        
        <!-- Sharp Forward Direction Wedge -->
        <polygon points="0,-16 -6,-9 6,-9" fill="#D97706" />
      </g>
    `;
  }
}
