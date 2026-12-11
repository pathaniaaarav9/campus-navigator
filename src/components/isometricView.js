// Isometric 3D Multi-Floor Building Stack Viewer
// Renders all 4 building floors in stacked 3D isometric perspective
// Visualizes multi-floor vertical transitions through stairs and elevators

import { FLOORS, VERTICAL_CONNECTORS, BUILDING_INFO } from '../data/buildingData.js';

export class IsometricBuildingView {
  constructor(containerElement, options = {}) {
    this.container = containerElement;
    this.onFloorSelect = options.onFloorSelect || (() => {});
    this.activeRoute = null;
    this.selectedFloor = options.initialFloor || 1;
    this.init();
  }

  init() {
    this.container.innerHTML = `
      <div class="iso-viewport" id="iso-viewport">
        <svg id="iso-svg" viewBox="-150 -100 1300 1150" preserveAspectRatio="xMidYMid meet">
          <defs>
            <!-- Isometric Floor Gradient (Warm Alabaster) -->
            <linearGradient id="iso-slab-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="100%" stop-color="#F2EDE4" />
            </linearGradient>
            <!-- Vertical Shaft Glow -->
            <linearGradient id="shaft-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#D97706" stop-opacity="0.8" />
              <stop offset="100%" stop-color="#B45309" stop-opacity="0.3" />
            </linearGradient>
          </defs>

          <!-- Vertical Connector Shafts (Stairwells & Elevators rising through all floors) -->
          <g id="iso-vertical-shafts"></g>

          <!-- Stacked Floor Plates (Rendered from Floor 1 up to Floor 4) -->
          <g id="iso-floors-stack"></g>

          <!-- 3D Navigation Path connecting across floors -->
          <g id="iso-route-layer"></g>
        </svg>

        <div class="iso-overlay-hint">
          <span class="iso-hint-badge">3D MULTI-FLOOR ISOMETRIC PERSPECTIVE</span>
          <span class="iso-hint-sub">Click any floor plate to inspect floor blueprint</span>
        </div>
      </div>
    `;

    this.svg = this.container.querySelector("#iso-svg");
    this.render();
  }

  // Convert 2D building coordinates (0..1000, 0..620) to isometric 2D canvas coordinates
  // with vertical stacking offset per floor
  projectIso(x, y, floor) {
    // Center around (500, 310)
    const cx = x - 500;
    const cy = y - 310;

    // Isometric projection angle (~30 deg)
    const cosA = 0.866; // cos(30 deg)
    const sinA = 0.5;   // sin(30 deg)

    const floorIndex = FLOORS.findIndex((f) => f.level === floor);
    const stackIdx = floorIndex >= 0 ? floorIndex : 0;

    const isoX = 500 + (cx - cy) * cosA * 0.72;
    const isoY = 660 + (cx + cy) * sinA * 0.45 - stackIdx * 260;

    return { x: isoX, y: isoY };
  }

  setRoute(pathResult) {
    this.activeRoute = pathResult;
    this.render();
  }

  clearRoute() {
    this.activeRoute = null;
    this.render();
  }

  setFloor(floorLevel) {
    this.selectedFloor = floorLevel;
    this.render();
  }

  render() {
    this.renderVerticalShafts();
    this.renderFloorPlates();
    this.render3DRoute();
  }

  renderVerticalShafts() {
    const shaftGroup = this.svg.querySelector("#iso-vertical-shafts");
    let shaftSvg = "";

    const firstFloor = FLOORS[0]?.level || 4;
    const lastFloor = FLOORS[FLOORS.length - 1]?.level || 5;

    VERTICAL_CONNECTORS.forEach((vc) => {
      const pBottom = this.projectIso(vc.x, vc.y, firstFloor);
      const pTop = this.projectIso(vc.x, vc.y, lastFloor);

      const isStair = vc.type === "stairs";
      const shaftColor = isStair ? "#D97706" : "#78716C";

      // Draw vertical architectural spine column
      shaftSvg += `
        <g class="iso-shaft" data-connector-id="${vc.id}">
          <line x1="${pBottom.x}" y1="${pBottom.y}" x2="${pTop.x}" y2="${pTop.y}" 
                stroke="${shaftColor}" stroke-width="2" stroke-dasharray="4,4" opacity="0.6" />
          
          <!-- Column cap top & bottom -->
          <circle cx="${pBottom.x}" cy="${pBottom.y}" r="5" fill="#1C1917" />
          <circle cx="${pTop.x}" cy="${pTop.y}" r="5" fill="#1C1917" />
          
          <!-- Label at top -->
          <text x="${pTop.x}" y="${pTop.y - 12}" fill="#1C1917" 
                font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">
            ${vc.code} SHAFT
          </text>
        </g>
      `;
    });

    shaftGroup.innerHTML = shaftSvg;
  }

  renderFloorPlates() {
    const stackGroup = this.svg.querySelector("#iso-floors-stack");
    let stackSvg = "";

    // Authentic building perimeter vertices in 2D
    const shell2D = [
      [210, 45],
      [790, 45],
      [900, 310],
      [790, 480],
      [580, 480],
      [570, 580],
      [430, 580],
      [420, 480],
      [220, 480],
      [60, 310],
    ];

    // Render floors bottom-to-top (1 to totalFloors) for correct painter's algorithm depth
    FLOORS.forEach((floor) => {
      const isSelected = this.selectedFloor === floor.level;
      const hasRouteOnFloor = this.activeRoute?.floorSegments?.some((s) => s.floor === floor.level);

      const isoPoints = shell2D.map(([x, y]) => this.projectIso(x, y, floor.level));
      const floorPlatePolygon = isoPoints.map((pt) => `${pt.x},${pt.y}`).join(" ");

      const cWest = this.projectIso(60, 310, floor.level);
      const cBottom = this.projectIso(430, 580, floor.level);

      const plateStroke = isSelected ? "#D97706" : hasRouteOnFloor ? "#B45309" : "#1C1917";
      const plateStrokeWidth = isSelected ? 3 : 1.5;

      stackSvg += `
        <g class="iso-floor-plate ${isSelected ? "iso-floor-active" : ""}" 
           data-floor="${floor.level}" tabindex="0" role="button">
          
          <!-- Main Top Slab Surface -->
          <polygon points="${floorPlatePolygon}" 
                   fill="${isSelected ? "#FAF5EE" : "url(#iso-slab-grad)"}" 
                   stroke="${plateStroke}" stroke-width="${plateStrokeWidth}" />

          <!-- Floor Level Sharp Badge in 3D space -->
          <g transform="translate(${cWest.x - 70}, ${cWest.y - 10})">
            <rect x="0" y="0" width="75" height="26" fill="${isSelected ? "#D97706" : "#1C1917"}" />
            <text x="37.5" y="17" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="11" font-weight="700" text-anchor="middle">
              ${floor.shortName}
            </text>
          </g>

          <!-- Subtitle / Room count badge -->
          <g transform="translate(${cWest.x + 15}, ${cWest.y + 12})">
            <rect x="0" y="0" width="220" height="20" fill="#FFFFFF" stroke="#E2DDD5" stroke-width="1" />
            <text x="8" y="14" fill="#44403C" font-family="'Plus Jakarta Sans', sans-serif" font-size="9.5" font-weight="600">
              ${floor.subtitle.substring(0, 36)}…
            </text>
          </g>

          <!-- Render Simplified Key Rooms on Isometric Slab -->
          ${this.renderIsoRooms(floor)}
        </g>
      `;
    });

    stackGroup.innerHTML = stackSvg;

    // Attach click listeners to floor plates
    this.container.querySelectorAll(".iso-floor-plate").forEach((el) => {
      el.addEventListener("click", () => {
        const fl = parseInt(el.dataset.floor, 10);
        this.selectedFloor = fl;
        this.render();
        this.onFloorSelect(fl);
      });
    });
  }

  renderIsoRooms(floor) {
    let roomsSvg = "";
    // Draw 3D room outlines for visual depth
    floor.rooms.forEach((room) => {
      const p1 = this.projectIso(room.x, room.y, floor.level);
      const p2 = this.projectIso(room.x + room.width, room.y, floor.level);
      const p3 = this.projectIso(room.x + room.width, room.y + room.height, floor.level);
      const p4 = this.projectIso(room.x, room.y + room.height, floor.level);

      roomsSvg += `
        <polygon points="${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y} ${p4.x},${p4.y}" 
                 fill="#FAF8F5" fill-opacity="0.85" stroke="#78716C" stroke-width="1" />
      `;
    });
    return roomsSvg;
  }

  render3DRoute() {
    const routeGroup = this.svg.querySelector("#iso-route-layer");
    routeGroup.innerHTML = "";

    if (!this.activeRoute || !this.activeRoute.success) return;

    let routeSvg = "";

    // 1. Draw horizontal path segments on each floor plate
    this.activeRoute.floorSegments.forEach((segment) => {
      const nodes = segment.nodes;
      if (nodes.length < 2) return;

      const isoPoints = nodes.map((n) => {
        const pt = this.projectIso(n.x, n.y, segment.floor);
        return `${pt.x},${pt.y}`;
      }).join(" L ");

      // Path on this floor plate
      routeSvg += `
        <!-- Route Glow -->
        <path d="M ${isoPoints}" fill="none" stroke="#FBBF24" stroke-width="7" opacity="0.5" />
        <!-- Main Route Line -->
        <path d="M ${isoPoints}" fill="none" stroke="#D97706" stroke-width="3.5" class="animated-route-line" />
      `;

      // Start beacon if on this floor
      if (segment.nodes[0].id === this.activeRoute.pathNodes[0].id) {
        const pStart = this.projectIso(segment.nodes[0].x, segment.nodes[0].y, segment.floor);
        routeSvg += `
          <g transform="translate(${pStart.x}, ${pStart.y})">
            <rect x="-10" y="-10" width="20" height="20" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8" />
            <text x="0" y="4" fill="#14532D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">A</text>
          </g>
        `;
      }

      // End beacon if on this floor
      const lastNode = this.activeRoute.pathNodes[this.activeRoute.pathNodes.length - 1];
      if (segment.nodes[segment.nodes.length - 1].id === lastNode.id) {
        const pEnd = this.projectIso(lastNode.x, lastNode.y, segment.floor);
        routeSvg += `
          <g transform="translate(${pEnd.x}, ${pEnd.y})">
            <rect x="-10" y="-10" width="20" height="20" fill="#FEE2E2" stroke="#991B1B" stroke-width="1.8" />
            <text x="0" y="4" fill="#7F1D1D" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">B</text>
          </g>
        `;
      }
    });

    // 2. Draw vertical inter-floor transfer lines between consecutive floor segments!
    for (let i = 0; i < this.activeRoute.floorSegments.length - 1; i++) {
      const seg1 = this.activeRoute.floorSegments[i];
      const seg2 = this.activeRoute.floorSegments[i + 1];

      if (seg1.exitConnector && seg2.entryConnector) {
        const p1 = this.projectIso(seg1.exitConnector.x, seg1.exitConnector.y, seg1.floor);
        const p2 = this.projectIso(seg2.entryConnector.x, seg2.entryConnector.y, seg2.floor);

        // Vertical animated climbing beam through the shaft!
        routeSvg += `
          <!-- Glowing Vertical Column -->
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" 
                stroke="#F59E0B" stroke-width="8" opacity="0.4" />
          
          <!-- Crisp Animated Transfer Line -->
          <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" 
                stroke="#D97706" stroke-width="4" stroke-dasharray="6,4" class="animated-route-line" />
          
          <!-- Transfer Callout Tag in 3D -->
          <g transform="translate(${(p1.x + p2.x) / 2}, ${(p1.y + p2.y) / 2})">
            <rect x="-70" y="-12" width="140" height="24" fill="#1C1917" stroke="#D97706" stroke-width="1.5" />
            <text x="0" y="4" fill="#FAF8F5" font-family="'Space Mono', monospace" font-size="9" font-weight="700" text-anchor="middle">
              ▲ FL.0${seg1.floor} ➔ FL.0${seg2.floor}
            </text>
          </g>
        `;
      }
    }

    routeGroup.innerHTML = routeSvg;
  }
}
