// Building Spatial & Architectural Dataset
// Authentic Floor Plan for Innovation & Academic Complex
// Modeled from Architectural Blueprint (Floors 1 - 5)

export const BUILDING_INFO = {
  name: "Academic & Science Complex",
  code: "ASC-01",
  totalFloors: 2,
  floorLevels: [4, 5],
  dimensions: { width: 1000, height: 620 },
  scaleMetersPerPx: 0.12, // 1000px is ~120m across
  floorHeightMeters: 4.2,
};

// Balcony zones (open-air light well voids where people cannot go)
export const BALCONY_ZONES = [
  { id: "balcony-1", x: 355, y: 195, width: 45, height: 140, label: "Balcony 1" },
  { id: "balcony-2", x: 535, y: 195, width: 40, height: 140, label: "Balcony 2" },
  { id: "balcony-3", x: 695, y: 195, width: 45, height: 140, label: "Balcony 3" },
];

// Vertical connectors (Stairs and Lifts/Elevators) connecting all building levels
export const VERTICAL_CONNECTORS = [
  {
    id: "stair-west",
    name: "West Stairs",
    code: "ST-W",
    type: "stairs",
    x: 80,
    y: 310,
    nodePrefix: "c-stairs-w",
    floors: [4, 5],
    accessible: false,
    description: "Pedestrian stairs at the west wing corner",
  },
  {
    id: "elevator-west",
    name: "West Elevator",
    code: "EL-W",
    type: "elevator",
    x: 130,
    y: 200,
    nodePrefix: "c-lift-w",
    floors: [4, 5],
    accessible: true,
    description: "Accessible elevator at the northwest corridor",
  },
  {
    id: "elevator-sw",
    name: "South-West Elevator",
    code: "EL-SW",
    type: "elevator",
    x: 370,
    y: 420,
    nodePrefix: "c-lift-sw",
    floors: [4, 5],
    accessible: true,
    description: "South-West wing passenger elevator",
  },
  {
    id: "stair-south-w",
    name: "South Protrusion Stairs (West)",
    code: "ST-SW",
    type: "stairs",
    x: 440,
    y: 490,
    nodePrefix: "c-stairs-sw",
    floors: [4, 5],
    accessible: false,
    description: "Stairs in south protrusion (west bay)",
  },
  {
    id: "stair-south-e",
    name: "South Protrusion Stairs (East)",
    code: "ST-SE",
    type: "stairs",
    x: 555,
    y: 490,
    nodePrefix: "c-stairs-se",
    floors: [4, 5],
    accessible: false,
    description: "Stairs in south protrusion (east bay)",
  },
  {
    id: "elevator-se",
    name: "South-East Elevator",
    code: "EL-SE",
    type: "elevator",
    x: 615,
    y: 420,
    nodePrefix: "c-lift-se",
    floors: [4, 5],
    accessible: true,
    description: "South-East wing passenger elevator",
  },
];

// Helper to generate room definitions for any floor level
function createRoomsForFloor(floorLevel) {
  const p = floorLevel; // Floor prefix (e.g. 4 for 4xx, 5 for 5xx)

  return [
    // Top Edge Classrooms (North Wing)
    {
      id: `room-${p}45`,
      number: `${p}45`,
      name: `Classroom ${p}45`,
      category: "Classroom",
      floor: floorLevel,
      x: 210,
      y: 55,
      width: 100,
      height: 90,
      door: { x: 260, y: 145 },
      description: `Classroom ${p}45 on level ${floorLevel}`,
      capacity: 45,
      tags: ["classroom", "lecture", "hall", `${p}45`],
    },
    {
      id: `room-${p}46`,
      number: `${p}46`,
      name: `Classroom ${p}46`,
      category: "Classroom",
      floor: floorLevel,
      x: 315,
      y: 55,
      width: 125,
      height: 90,
      door: { x: 375, y: 145 },
      description: `Classroom ${p}46 on level ${floorLevel}`,
      capacity: 55,
      tags: ["classroom", "lecture", "hall", `${p}46`],
    },
    {
      id: `room-${p}47`,
      number: `${p}47`,
      name: `Classroom ${p}47`,
      category: "Classroom",
      floor: floorLevel,
      x: 445,
      y: 55,
      width: 75,
      height: 90,
      door: { x: 480, y: 145 },
      description: `Centerline Classroom ${p}47`,
      capacity: 35,
      tags: ["classroom", "lecture", `${p}47`],
    },
    {
      id: `room-${p}49`,
      number: `${p}49`,
      name: `Classroom ${p}49`,
      category: "Classroom",
      floor: floorLevel,
      x: 525,
      y: 55,
      width: 80,
      height: 90,
      door: { x: 565, y: 145 },
      description: `Classroom ${p}49 on level ${floorLevel}`,
      capacity: 40,
      tags: ["classroom", "lecture", `${p}49`],
    },
    {
      id: `room-${p}50`,
      number: `${p}50`,
      name: `Classroom ${p}50`,
      category: "Classroom",
      floor: floorLevel,
      x: 610,
      y: 55,
      width: 100,
      height: 90,
      door: { x: 660, y: 145 },
      description: `Classroom ${p}50 on level ${floorLevel}`,
      capacity: 50,
      tags: ["classroom", "lecture", `${p}50`],
    },
    {
      id: `room-${p}-washroom`,
      number: "WASH",
      name: `Washrooms Level ${floorLevel}`,
      category: "Restroom",
      floor: floorLevel,
      x: 715,
      y: 55,
      width: 70,
      height: 90,
      door: { x: 745, y: 145 },
      description: `Men's & Women's washrooms on level ${floorLevel}`,
      capacity: 10,
      tags: ["washroom", "restroom", "toilet", "wc", "bathroom"],
    },

    // Central Island Rooms & Amenities
    {
      id: `room-${p}-sitting-west`,
      number: "SA-W",
      name: "West Sitting Area",
      category: "Amenity",
      floor: floorLevel,
      x: 210,
      y: 195,
      width: 140,
      height: 140,
      door: { x: 275, y: 195 },
      additionalDoors: [
        { x: 275, y: 335 },
        { x: 210, y: 265 },
      ],
      description: "Spacious communal sitting and lounge area",
      capacity: 35,
      tags: ["sitting", "lounge", "seating", "study", "chairs"],
    },
    {
      id: `room-${p}48`,
      number: `${p}48`,
      name: `Classroom ${p}48 (Central Hall)`,
      category: "Classroom",
      floor: floorLevel,
      x: 440,
      y: 195,
      width: 90,
      height: 140,
      door: { x: 485, y: 195 },
      additionalDoors: [{ x: 485, y: 335 }],
      description: `Central Hall Classroom ${p}48 with dual corridor access`,
      capacity: 60,
      tags: ["classroom", "room", "hall", `${p}48`],
    },
    {
      id: `room-${p}-sitting-east`,
      number: "SA-E",
      name: "East Sitting Area",
      category: "Amenity",
      floor: floorLevel,
      x: 615,
      y: 195,
      width: 75,
      height: 140,
      door: { x: 650, y: 195 },
      additionalDoors: [{ x: 650, y: 335 }],
      description: "Quiet sitting bay between central routes",
      capacity: 15,
      tags: ["sitting", "lounge", "seating", "study"],
    },

    // Bottom Wall Rooms & Protrusion (South Wing)
    {
      id: `room-${p}42`,
      number: `${p}42`,
      name: `Classroom ${p}42`,
      category: "Classroom",
      floor: floorLevel,
      x: 230,
      y: 385,
      width: 100,
      height: 85,
      door: { x: 280, y: 385 },
      description: `Classroom ${p}42 on level ${floorLevel}`,
      capacity: 45,
      tags: ["classroom", "lecture", `${p}42`],
    },
    {
      id: `room-${p}40a`,
      number: `${p}40A`,
      name: `Classroom ${p}40A`,
      category: "Classroom",
      floor: floorLevel,
      x: 470,
      y: 430,
      width: 60,
      height: 140,
      door: { x: 500, y: 430 },
      description: `Classroom ${p}40A in South Wing Protrusion`,
      capacity: 35,
      tags: ["classroom", "lecture", `${p}40a`, `${p}40A`],
    },
    {
      id: `room-${p}38`,
      number: `${p}38`,
      name: `Classroom ${p}38`,
      category: "Classroom",
      floor: floorLevel,
      x: 655,
      y: 385,
      width: 65,
      height: 85,
      door: { x: 685, y: 385 },
      description: `Classroom ${p}38 on level ${floorLevel}`,
      capacity: 30,
      tags: ["classroom", "lecture", `${p}38`],
    },
    {
      id: `room-${p}37`,
      number: `${p}37`,
      name: `Classroom ${p}37`,
      category: "Classroom",
      floor: floorLevel,
      x: 725,
      y: 385,
      width: 65,
      height: 85,
      door: { x: 755, y: 385 },
      description: `Classroom ${p}37 on level ${floorLevel}`,
      capacity: 30,
      tags: ["classroom", "lecture", `${p}37`],
    },
  ];
}

export const FLOORS = [
  {
    level: 4,
    name: "Fourth Floor",
    shortName: "FL.04",
    subtitle: "Classrooms 445-450, 448, 442, 440A, 438, 437, Sitting Areas, Balconies & Routes",
    themeColor: "#1C1917",
    rooms: createRoomsForFloor(4),
  },
  {
    level: 5,
    name: "Fifth Floor",
    shortName: "FL.05",
    subtitle: "Classrooms 545-550, 548, 542, 540A, 538, 537, Sitting Areas, Balconies & Routes",
    themeColor: "#D97706",
    rooms: createRoomsForFloor(5),
  },
];

// Hallway waypoints on each floor
// Accurately models the North & South corridors, the 3 cross Routes, and connections to all doors & stairs
export function getCorridorGraphForFloor(floorLevel) {
  const f = floorLevel;

  const nodes = [
    // --- North Corridor Line (y = 170) ---
    { id: `c-n-210-f${f}`, x: 210, y: 170, floor: f, label: "North-West Corridor Junction" },
    { id: `c-n-260-f${f}`, x: 260, y: 170, floor: f, label: `Room ${f}45 Entrance` },
    { id: `c-n-375-f${f}`, x: 375, y: 170, floor: f, label: `Room ${f}46 Entrance` },
    { id: `c-n-420-f${f}`, x: 420, y: 170, floor: f, label: "Route 1 North Portal" },
    { id: `c-n-480-f${f}`, x: 480, y: 170, floor: f, label: `Room ${f}47 & ${f}48 North Entrance` },
    { id: `c-n-565-f${f}`, x: 565, y: 170, floor: f, label: `Room ${f}49 Entrance` },
    { id: `c-n-595-f${f}`, x: 595, y: 170, floor: f, label: "Route 2 North Portal" },
    { id: `c-n-660-f${f}`, x: 660, y: 170, floor: f, label: `Room ${f}50 Entrance` },
    { id: `c-n-745-f${f}`, x: 745, y: 170, floor: f, label: `Washrooms Entrance` },
    { id: `c-n-760-f${f}`, x: 760, y: 170, floor: f, label: "Route 3 North Portal" },
    { id: `c-n-790-f${f}`, x: 790, y: 170, floor: f, label: "North-East Corridor Junction" },

    // --- South Corridor Line (y = 360) ---
    { id: `c-s-210-f${f}`, x: 210, y: 360, floor: f, label: "South-West Corridor Junction" },
    { id: `c-s-280-f${f}`, x: 280, y: 360, floor: f, label: `Room ${f}42 Entrance` },
    { id: `c-lift-sw-f${f}`, x: 370, y: 360, floor: f, label: "South-West Elevator Lobby" },
    { id: `c-s-420-f${f}`, x: 420, y: 360, floor: f, label: "Route 1 South Portal" },
    { id: `c-stairs-sw-f${f}`, x: 440, y: 360, floor: f, label: "South-West Stairs Access" },
    { id: `c-s-485-f${f}`, x: 485, y: 360, floor: f, label: `Room ${f}48 South Entrance` },
    { id: `c-s-500-f${f}`, x: 500, y: 360, floor: f, label: `Room ${f}40A Entrance` },
    { id: `c-stairs-se-f${f}`, x: 555, y: 360, floor: f, label: "South-East Stairs Access" },
    { id: `c-s-595-f${f}`, x: 595, y: 360, floor: f, label: "Route 2 South Portal" },
    { id: `c-lift-se-f${f}`, x: 615, y: 360, floor: f, label: "South-East Elevator Lobby" },
    { id: `c-s-685-f${f}`, x: 685, y: 360, floor: f, label: `Room ${f}38 Entrance` },
    { id: `c-s-755-f${f}`, x: 755, y: 360, floor: f, label: `Room ${f}37 Entrance` },
    { id: `c-s-760-f${f}`, x: 760, y: 360, floor: f, label: "Route 3 South Portal" },
    { id: `c-s-790-f${f}`, x: 790, y: 360, floor: f, label: "South-East Corridor Junction" },

    // --- West Angled Corridor & West Vertical Connectors ---
    { id: `c-lift-w-f${f}`, x: 130, y: 200, floor: f, label: "West Elevator Landing" },
    { id: `c-stairs-w-f${f}`, x: 80, y: 310, floor: f, label: "West Stairs Corner Landing" },

    // --- East Angled Connector ---
    { id: `c-e-mid-f${f}`, x: 860, y: 310, floor: f, label: "East Wing Outer Corridor" },

    // --- South Protrusion Stairs Landings ---
    { id: `c-stairs-sw-land-f${f}`, x: 440, y: 490, floor: f, label: "South-West Stairs Bay" },
    { id: `c-stairs-se-land-f${f}`, x: 555, y: 490, floor: f, label: "South-East Stairs Bay" },
  ];

  const edges = [
    // North Spine edges
    [`c-n-210-f${f}`, `c-n-260-f${f}`],
    [`c-n-260-f${f}`, `c-n-375-f${f}`],
    [`c-n-375-f${f}`, `c-n-420-f${f}`],
    [`c-n-420-f${f}`, `c-n-480-f${f}`],
    [`c-n-480-f${f}`, `c-n-565-f${f}`],
    [`c-n-565-f${f}`, `c-n-595-f${f}`],
    [`c-n-595-f${f}`, `c-n-660-f${f}`],
    [`c-n-660-f${f}`, `c-n-745-f${f}`],
    [`c-n-745-f${f}`, `c-n-760-f${f}`],
    [`c-n-760-f${f}`, `c-n-790-f${f}`],

    // South Spine edges
    [`c-s-210-f${f}`, `c-s-280-f${f}`],
    [`c-s-280-f${f}`, `c-lift-sw-f${f}`],
    [`c-lift-sw-f${f}`, `c-s-420-f${f}`],
    [`c-s-420-f${f}`, `c-stairs-sw-f${f}`],
    [`c-stairs-sw-f${f}`, `c-s-485-f${f}`],
    [`c-s-485-f${f}`, `c-s-500-f${f}`],
    [`c-s-500-f${f}`, `c-stairs-se-f${f}`],
    [`c-stairs-se-f${f}`, `c-s-595-f${f}`],
    [`c-s-595-f${f}`, `c-lift-se-f${f}`],
    [`c-lift-se-f${f}`, `c-s-685-f${f}`],
    [`c-s-685-f${f}`, `c-s-755-f${f}`],
    [`c-s-755-f${f}`, `c-s-760-f${f}`],
    [`c-s-760-f${f}`, `c-s-790-f${f}`],

    // 3 Cross Routes connecting North spine to South spine directly
    [`c-n-420-f${f}`, `c-s-420-f${f}`], // Route 1
    [`c-n-595-f${f}`, `c-s-595-f${f}`], // Route 2
    [`c-n-760-f${f}`, `c-s-760-f${f}`], // Route 3

    // West Wing outer loop connecting North & South via West Lift and West Stairs
    [`c-n-210-f${f}`, `c-lift-w-f${f}`],
    [`c-lift-w-f${f}`, `c-stairs-w-f${f}`],
    [`c-stairs-w-f${f}`, `c-s-210-f${f}`],

    // East Wing outer loop
    [`c-n-790-f${f}`, `c-e-mid-f${f}`],
    [`c-e-mid-f${f}`, `c-s-790-f${f}`],

    // South Protrusion stairs landing connections
    [`c-stairs-sw-f${f}`, `c-stairs-sw-land-f${f}`],
    [`c-stairs-se-f${f}`, `c-stairs-se-land-f${f}`],
  ];

  return { nodes, edges };
}

// Map of room IDs to Room objects for O(1) lookup
export const ROOM_INDEX = {};
FLOORS.forEach((floor) => {
  floor.rooms.forEach((room) => {
    ROOM_INDEX[room.id] = room;
  });
});
