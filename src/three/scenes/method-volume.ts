type Vector = readonly [number, number, number];

type VolumePart = {
  id: string;
  material: "mass" | "slab";
  size: Vector;
  position: Vector;
};

type Bounds = readonly [
  x: number,
  floor: number,
  z: number,
  width: number,
  height: number,
  depth: number,
];

// x/z indicam o centro e floor indica a base de cada massa. A laje inferior é a pegada
// constante e também dimensiona a sombra de contato (3d-architecture.md §§4 e 7).
const footprint: Bounds = [0, 0, 0, 4.8, 0.16, 3.3];

const geometry = {
  west: {
    material: "mass",
    states: [
      [-1.2, 0.16, 0, 2.4, 1.7, 3.3],
      [-1.27, 0.16, 0, 2.26, 1.85, 3.3],
      [-1.35, 0.16, -0.22, 2.1, 1.95, 2.86],
      [-1.35, 0.16, -0.22, 2.1, 1.95, 2.86],
      [-1.35, 0.16, -0.22, 2.1, 1.95, 2.86],
    ],
  },
  eastRear: {
    material: "mass",
    states: [
      [1.2, 0.16, -0.825, 2.4, 1.7, 1.65],
      [1.27, 0.16, -0.87, 2.26, 1.6, 1.56],
      [1.25, 0.16, -0.97, 2.1, 1.55, 1.36],
      [1.25, 0.16, -0.97, 2.1, 1.55, 1.36],
      [1.25, 0.16, -0.97, 2.1, 1.55, 1.36],
    ],
  },
  eastFront: {
    material: "mass",
    states: [
      [1.2, 0.16, 0.825, 2.4, 1.7, 1.65],
      [1.27, 0.16, 0.87, 2.26, 1.25, 1.56],
      [1.42, 0.16, 0.82, 1.76, 0.95, 1.18],
      [1.42, 0.16, 0.82, 1.76, 0.95, 1.18],
      [1.42, 0.16, 0.82, 1.76, 0.95, 1.18],
    ],
  },
  roof: {
    material: "slab",
    states: [
      [-1.35, 1.86, -0.22, 0, 0, 0],
      [-1.35, 2.01, -0.22, 0, 0, 0],
      [-1.35, 2.11, -0.22, 0, 0, 0],
      [-1.31, 2.11, -0.19, 2.18, 0.12, 2.96],
      [-1.25, 2.11, -0.17, 2.3, 0.12, 2.98],
    ],
  },
  terrace: {
    material: "slab",
    states: [
      [1.35, 1.86, 0.78, 0, 0, 0],
      [1.35, 1.41, 0.78, 0, 0, 0],
      [1.35, 1.11, 0.78, 0, 0, 0],
      [1.38, 1.11, 0.78, 1.84, 0.1, 1.26],
      [1.33, 1.11, 0.79, 1.96, 0.1, 1.32],
    ],
  },
} as const satisfies Record<
  string,
  { material: VolumePart["material"]; states: readonly Bounds[] }
>;

function box(id: string, material: VolumePart["material"], bounds: Bounds): VolumePart {
  const [x, floor, z, width, height, depth] = bounds;
  return { id, material, position: [x, floor + height / 2, z], size: [width, height, depth] };
}

function interpolate(from: Bounds, to: Bounds, amount: number): Bounds {
  const value = (index: 0 | 1 | 2 | 3 | 4 | 5) => from[index] + (to[index] - from[index]) * amount;
  return [value(0), value(1), value(2), value(3), value(4), value(5)];
}

/** IM07-04 pede apenas o pôster com menos de três etapas. O renderizador usa progresso em [0, 1]. */
export function sampleMethodVolume(stepCount: number, progress: number): VolumePart[] | null {
  if (!Number.isSafeInteger(stepCount) || stepCount < 3 || !Number.isFinite(progress)) return null;

  const lastStage = 4;
  const intervals = stepCount - 1;
  const step = Math.min(1, Math.max(0, progress)) * intervals;
  const start = Math.floor(step);
  const end = Math.min(start + 1, intervals);

  return [
    box("footprint", "slab", footprint),
    ...Object.entries(geometry).map(([id, { material, states }]) => {
      function boundsAt(index: number): Bounds {
        const stage = (index / intervals) * lastStage;
        const lower = stepCount <= 5 ? Math.round(stage) : Math.floor(stage);
        const from = states[lower] ?? states[0];
        const to = states[lower + 1] ?? from;
        return stepCount <= 5 ? from : interpolate(from, to, stage - lower);
      }

      return box(id, material, interpolate(boundsAt(start), boundsAt(end), step - start));
    }),
  ];
}
