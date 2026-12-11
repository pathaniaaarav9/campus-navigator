// Spatial Graph & Pathfinding Algorithms: A* and Dijkstra
// Supports 3D Multi-Floor Building Navigation, Accessible Routing, and Turn-by-Turn Guidance

import { FLOORS, VERTICAL_CONNECTORS, BUILDING_INFO, getCorridorGraphForFloor } from '../data/buildingData.js';

// Priority Queue for optimal pathfinding performance
class MinPriorityQueue {
  constructor() {
    this.heap = [];
  }

  push(item, priority) {
    this.heap.push({ item, priority });
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    if (this.heap.length === 0) return null;
    const top = this.heap[0];
    const bottom = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = bottom;
      this._sinkDown(0);
    }
    return top.item;
  }

  isEmpty() {
    return this.heap.length === 0;
  }

  _bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.heap[index].priority < this.heap[parentIndex].priority) {
        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else {
        break;
      }
    }
  }

  _sinkDown(index) {
    const length = this.heap.length;
    while (true) {
      let left = index * 2 + 1;
      let right = index * 2 + 2;
      let smallest = index;

      if (left < length && this.heap[left].priority < this.heap[smallest].priority) {
        smallest = left;
      }
      if (right < length && this.heap[right].priority < this.heap[smallest].priority) {
        smallest = right;
      }

      if (smallest !== index) {
        [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
        index = smallest;
      } else {
        break;
      }
    }
  }
}

// Build the multi-floor spatial graph
export function buildBuildingGraph(options = { accessibleOnly: false, elevatorWaitPenalty: 15, stairWeightMultiplier: 1.3 }) {
  const nodes = new Map();
  const adjacency = new Map();

  function addNode(node) {
    nodes.set(node.id, node);
    if (!adjacency.has(node.id)) {
      adjacency.set(node.id, []);
    }
  }

  function addEdge(fromId, toId, cost, meta = {}) {
    if (!adjacency.has(fromId)) adjacency.set(fromId, []);
    if (!adjacency.has(toId)) adjacency.set(toId, []);

    adjacency.get(fromId).push({ target: toId, cost, meta });
    adjacency.get(toId).push({ target: fromId, cost, meta });
  }

  // 1. Add Corridor Nodes and Edges for all floors
  FLOORS.forEach((floor) => {
    const { nodes: floorNodes, edges: floorEdges } = getCorridorGraphForFloor(floor.level);

    floorNodes.forEach((node) => addNode(node));

    floorEdges.forEach(([uId, vId]) => {
      const u = nodes.get(uId);
      const v = nodes.get(vId);
      if (u && v) {
        const dx = (u.x - v.x) * BUILDING_INFO.scaleMetersPerPx;
        const dy = (u.y - v.y) * BUILDING_INFO.scaleMetersPerPx;
        const dist = Math.sqrt(dx * dx + dy * dy);
        addEdge(uId, vId, dist, { type: "corridor", floor: floor.level });
      }
    });

    // 2. Add Room Nodes & Door Connectors
    floor.rooms.forEach((room) => {
      const centerNodeId = `room-${room.id}-center`;
      const centerNode = {
        id: centerNodeId,
        x: room.x + room.width / 2,
        y: room.y + room.height / 2,
        floor: room.floor,
        roomId: room.id,
        roomNumber: room.number,
        label: room.name,
        isRoom: true,
      };
      addNode(centerNode);

      // Connect room center to its primary door
      const doorNodeId = `door-${room.id}`;
      const doorNode = {
        id: doorNodeId,
        x: room.door.x,
        y: room.door.y,
        floor: room.floor,
        roomId: room.id,
        isDoor: true,
        label: `Door to ${room.name}`,
      };
      addNode(doorNode);

      // Distance from center to door
      const dx1 = (centerNode.x - doorNode.x) * BUILDING_INFO.scaleMetersPerPx;
      const dy1 = (centerNode.y - doorNode.y) * BUILDING_INFO.scaleMetersPerPx;
      addEdge(centerNodeId, doorNodeId, Math.sqrt(dx1 * dx1 + dy1 * dy1), { type: "room-door", floor: room.floor });

      // Connect door node to the nearest corridor node(s) on the same floor
      let nearestCorridor = null;
      let minCorridorDist = Infinity;

      floorNodes.forEach((cn) => {
        const ddx = (doorNode.x - cn.x) * BUILDING_INFO.scaleMetersPerPx;
        const ddy = (doorNode.y - cn.y) * BUILDING_INFO.scaleMetersPerPx;
        const d = Math.sqrt(ddx * ddx + ddy * ddy);
        if (d < minCorridorDist) {
          minCorridorDist = d;
          nearestCorridor = cn;
        }
      });

      if (nearestCorridor) {
        addEdge(doorNodeId, nearestCorridor.id, Math.max(minCorridorDist, 1), { type: "door-corridor", floor: room.floor });
      }

      // Additional doors if present
      if (room.additionalDoors) {
        room.additionalDoors.forEach((addDoor, idx) => {
          const addDoorId = `door-${room.id}-alt-${idx}`;
          const altDoorNode = {
            id: addDoorId,
            x: addDoor.x,
            y: addDoor.y,
            floor: room.floor,
            roomId: room.id,
            isDoor: true,
            label: `Alternate Entrance ${idx + 1} (${room.name})`,
          };
          addNode(altDoorNode);
          const ddx = (centerNode.x - altDoorNode.x) * BUILDING_INFO.scaleMetersPerPx;
          const ddy = (centerNode.y - altDoorNode.y) * BUILDING_INFO.scaleMetersPerPx;
          addEdge(centerNodeId, addDoorId, Math.sqrt(ddx * ddx + ddy * ddy), { type: "room-door", floor: room.floor });

          let nearCn = null;
          let nearDist = Infinity;
          floorNodes.forEach((cn) => {
            const cdx = (altDoorNode.x - cn.x) * BUILDING_INFO.scaleMetersPerPx;
            const cdy = (altDoorNode.y - cn.y) * BUILDING_INFO.scaleMetersPerPx;
            const dist = Math.sqrt(cdx * cdx + cdy * cdy);
            if (dist < nearDist) {
              nearDist = dist;
              nearCn = cn;
            }
          });
          if (nearCn) {
            addEdge(addDoorId, nearCn.id, Math.max(nearDist, 1), { type: "door-corridor", floor: room.floor });
          }
        });
      }
    });
  });

  // 3. Add Vertical Connector Edges (Stairs & Elevators between floors)
  VERTICAL_CONNECTORS.forEach((connector) => {
    // If user requested accessible only and connector is stairs, skip
    if (options.accessibleOnly && connector.type === "stairs") {
      return;
    }

    const isStair = connector.type === "stairs";
    const baseFloorDist = BUILDING_INFO.floorHeightMeters;

    // Connect available floors for this connector
    const connectorFloors = connector.floors || FLOORS.map((f) => f.level);
    for (let i = 0; i < connectorFloors.length; i++) {
      for (let j = i + 1; j < connectorFloors.length; j++) {
        const f1 = connectorFloors[i];
        const f2 = connectorFloors[j];
        // Find corresponding corridor node on f1 and f2
        let n1Id = connector.nodePrefix ? `${connector.nodePrefix}-f${f1}` : null;
        let n2Id = connector.nodePrefix ? `${connector.nodePrefix}-f${f2}` : null;

        if (n1Id && n2Id && nodes.has(n1Id) && nodes.has(n2Id)) {
          const floorDiff = Math.abs(f2 - f1);

          // For stairs, must only connect adjacent floors directly:
          if (isStair) {
            if (floorDiff === 1) {
              const stairCost = baseFloorDist * (options.stairWeightMultiplier || 1.3) + 4.0;
              addEdge(n1Id, n2Id, stairCost, {
                type: "vertical-stairs",
                connectorId: connector.id,
                connectorName: connector.name,
                fromFloor: f1,
                toFloor: f2,
              });
            }
          } else {
            // For elevator: can travel between any floors directly!
            // Cost = elevator wait penalty + floor travel
            const elevatorCost = (options.elevatorWaitPenalty || 15) + floorDiff * (baseFloorDist * 0.8);
            addEdge(n1Id, n2Id, elevatorCost, {
              type: "vertical-elevator",
              connectorId: connector.id,
              connectorName: connector.name,
              fromFloor: f1,
              toFloor: f2,
            });
          }
        }
      }
    }
  });

  return { nodes, adjacency };
}

// 3D Euclidean Heuristic for A*
function calculateHeuristic(nodeA, nodeB) {
  if (!nodeA || !nodeB) return 0;
  const dx = (nodeA.x - nodeB.x) * BUILDING_INFO.scaleMetersPerPx;
  const dy = (nodeA.y - nodeB.y) * BUILDING_INFO.scaleMetersPerPx;
  const df = (nodeA.floor - nodeB.floor) * BUILDING_INFO.floorHeightMeters * 2.0; // Floor change cost weighting
  return Math.sqrt(dx * dx + dy * dy + df * df);
}

// Universal Pathfinding function supporting both 'astar' and 'dijkstra'
export function findPath(startRoomId, endRoomId, algorithm = "astar", options = {}) {
  const startTime = performance.now();
  const graph = buildBuildingGraph(options);
  const { nodes, adjacency } = graph;

  const startNodeId = `room-${startRoomId}-center`;
  const endNodeId = `room-${endRoomId}-center`;

  if (!nodes.has(startNodeId) || !nodes.has(endNodeId)) {
    return {
      success: false,
      error: "Start or destination room not found in building spatial graph",
    };
  }

  const startNode = nodes.get(startNodeId);
  const endNode = nodes.get(endNodeId);

  const distances = new Map();
  const previous = new Map();
  const edgeMetaMap = new Map();
  const visitedOrder = [];
  const visitedSet = new Set();

  nodes.forEach((_, id) => {
    distances.set(id, Infinity);
  });
  distances.set(startNodeId, 0);

  const pq = new MinPriorityQueue();
  const initialPriority = algorithm === "astar" ? calculateHeuristic(startNode, endNode) : 0;
  pq.push(startNodeId, initialPriority);

  let targetFound = false;

  while (!pq.isEmpty()) {
    const currentId = pq.pop();

    if (visitedSet.has(currentId)) continue;
    visitedSet.add(currentId);
    visitedOrder.push(currentId);

    if (currentId === endNodeId) {
      targetFound = true;
      break;
    }

    const currentDist = distances.get(currentId);
    const neighbors = adjacency.get(currentId) || [];

    for (const edge of neighbors) {
      const neighborId = edge.target;
      if (visitedSet.has(neighborId)) continue;

      const alt = currentDist + edge.cost;
      if (alt < distances.get(neighborId)) {
        distances.set(neighborId, alt);
        previous.set(neighborId, currentId);
        edgeMetaMap.set(neighborId, edge.meta);

        const neighborNode = nodes.get(neighborId);
        const heuristic = algorithm === "astar" ? calculateHeuristic(neighborNode, endNode) : 0;
        const priority = alt + heuristic;

        pq.push(neighborId, priority);
      }
    }
  }

  const executionTimeMs = performance.now() - startTime;

  if (!targetFound) {
    return {
      success: false,
      error: "No navigable route exists between selected locations with current constraints.",
    };
  }

  // Reconstruct path
  const pathNodeIds = [];
  let curr = endNodeId;
  while (curr) {
    pathNodeIds.unshift(curr);
    curr = previous.get(curr);
  }

  const pathNodes = pathNodeIds.map((id) => nodes.get(id));
  const totalDistanceMeters = distances.get(endNodeId);
  const walkingSpeedMps = 1.35; // Standard indoor walking speed ~ 1.35 m/s (4.8 km/h)
  const estimatedTimeSec = Math.round(totalDistanceMeters / walkingSpeedMps);

  // Split path into floor segments
  const floorSegments = partitionPathByFloor(pathNodes, edgeMetaMap);

  // Generate turn-by-turn guidance
  const instructions = generateTurnByTurnDirections(pathNodes, edgeMetaMap);

  return {
    success: true,
    algorithm,
    totalDistanceMeters: Math.round(totalDistanceMeters * 10) / 10,
    estimatedTimeSec,
    nodesEvaluated: visitedOrder.length,
    totalGraphNodes: nodes.size,
    executionTimeMs: Math.round(executionTimeMs * 100) / 100,
    pathNodeIds,
    pathNodes,
    floorSegments,
    instructions,
    visitedOrder,
  };
}

// Partition path into floor segments for multi-floor rendering
function partitionPathByFloor(pathNodes) {
  const segments = [];
  if (pathNodes.length === 0) return segments;

  let currentFloor = pathNodes[0].floor;
  let currentSegment = {
    floor: currentFloor,
    nodes: [pathNodes[0]],
    entryConnector: null,
    exitConnector: null,
  };

  for (let i = 1; i < pathNodes.length; i++) {
    const prevNode = pathNodes[i - 1];
    const currNode = pathNodes[i];

    if (currNode.floor !== currentFloor) {
      // Floor change transition!
      currentSegment.exitConnector = {
        fromFloor: currentFloor,
        toFloor: currNode.floor,
        x: prevNode.x,
        y: prevNode.y,
      };
      segments.push(currentSegment);

      // Start new segment
      currentFloor = currNode.floor;
      currentSegment = {
        floor: currentFloor,
        nodes: [currNode],
        entryConnector: {
          fromFloor: prevNode.floor,
          toFloor: currentFloor,
          x: currNode.x,
          y: currNode.y,
        },
        exitConnector: null,
      };
    } else {
      currentSegment.nodes.push(currNode);
    }
  }

  if (currentSegment.nodes.length > 0) {
    segments.push(currentSegment);
  }

  return segments;
}

// Generate intelligent, human-friendly turn-by-turn navigation instructions
function generateTurnByTurnDirections(pathNodes, edgeMetaMap) {
  const steps = [];
  if (pathNodes.length < 2) return steps;

  const startNode = pathNodes[0];
  const endNode = pathNodes[pathNodes.length - 1];

  steps.push({
    index: 1,
    type: "depart",
    floor: startNode.floor,
    icon: "pin-start",
    title: `Start at ${startNode.label}`,
    description: `Exit Room ${startNode.roomNumber || ""} onto Floor ${startNode.floor} corridor`,
    distanceMeters: 0,
    node: startNode,
  });

  let stepCounter = 2;
  let accumulatedDist = 0;
  let lastVector = null;

  for (let i = 1; i < pathNodes.length; i++) {
    const prev = pathNodes[i - 1];
    const curr = pathNodes[i];
    const meta = edgeMetaMap.get(curr.id) || {};

    const dx = (curr.x - prev.x) * BUILDING_INFO.scaleMetersPerPx;
    const dy = (curr.y - prev.y) * BUILDING_INFO.scaleMetersPerPx;
    const segDist = Math.sqrt(dx * dx + dy * dy);

    // Check for floor transfer
    if (curr.floor !== prev.floor) {
      const isUp = curr.floor > prev.floor;
      const isStair = meta.type === "vertical-stairs" || prev.id.includes("c-n-220") || prev.id.includes("c-s-780");
      const connectorName = meta.connectorName || (isStair ? "Stairwell" : "Elevator Core");

      steps.push({
        index: stepCounter++,
        type: "floor-transfer",
        floor: prev.floor,
        targetFloor: curr.floor,
        icon: isStair ? (isUp ? "stairs-up" : "stairs-down") : (isUp ? "elevator-up" : "elevator-down"),
        title: `${isStair ? "Take" : "Use"} ${connectorName} to Level ${curr.floor}`,
        description: `${isUp ? "Ascend" : "Descend"} from Floor ${prev.floor} to Floor ${curr.floor} via ${connectorName}`,
        distanceMeters: Math.round(BUILDING_INFO.floorHeightMeters * Math.abs(curr.floor - prev.floor)),
        node: prev,
        nextNode: curr,
      });

      lastVector = null;
      accumulatedDist = 0;
      continue;
    }

    accumulatedDist += segDist;

    // Check if next node changes direction or reaches final destination
    const isDestination = i === pathNodes.length - 1;
    if (isDestination) {
      steps.push({
        index: stepCounter++,
        type: "arrive",
        floor: curr.floor,
        icon: "pin-end",
        title: `Arrive at ${curr.label}`,
        description: `Your destination ${curr.roomNumber ? `(Room ${curr.roomNumber})` : ""} is directly ahead`,
        distanceMeters: Math.round(accumulatedDist),
        node: curr,
      });
      break;
    }

    // Direction angle calculation
    const currVector = { dx, dy };
    if (lastVector && (dx !== 0 || dy !== 0)) {
      const angle1 = Math.atan2(lastVector.dy, lastVector.dx);
      const angle2 = Math.atan2(currVector.dy, currVector.dx);
      let diffAngle = (angle2 - angle1) * (180 / Math.PI);

      while (diffAngle > 180) diffAngle -= 360;
      while (diffAngle < -180) diffAngle += 360;

      // Detect significant turn (> 35 degrees)
      if (Math.abs(diffAngle) >= 35 && accumulatedDist >= 6) {
        let turnType = "straight";
        let turnText = "Continue along corridor";
        let turnIcon = "arrow-up";

        if (diffAngle > 55) {
          turnType = "turn-right";
          turnText = "Turn right";
          turnIcon = "turn-right";
        } else if (diffAngle < -55) {
          turnType = "turn-left";
          turnText = "Turn left";
          turnIcon = "turn-left";
        } else if (diffAngle > 30) {
          turnType = "slight-right";
          turnText = "Bear slight right";
          turnIcon = "slight-right";
        } else if (diffAngle < -30) {
          turnType = "slight-left";
          turnText = "Bear slight left";
          turnIcon = "slight-left";
        }

        steps.push({
          index: stepCounter++,
          type: turnType,
          floor: curr.floor,
          icon: turnIcon,
          title: `${turnText} into hallway`,
          description: `Walk ${Math.round(accumulatedDist)} meters and ${turnText.toLowerCase()} at junction`,
          distanceMeters: Math.round(accumulatedDist),
          node: curr,
        });

        accumulatedDist = 0;
      }
    }

    if (dx !== 0 || dy !== 0) {
      lastVector = currVector;
    }
  }

  return steps;
}
