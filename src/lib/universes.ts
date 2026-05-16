export const UNIVERSE_COUNT = 5;

export type UniverseConfig = {
  id: number;
  name: string;
  fog: [string, number, number];
  ambient: string;
  vignette: string;
};

export const UNIVERSES: UniverseConfig[] = [
  {
    id: 0,
    name: "galaxy",
    fog: ["#000000", 5, 34],
    ambient: "#0a1628",
    vignette:
      "linear-gradient(102deg, rgba(0,0,0,0.94) 0%, rgba(0,0,0,0.6) 45%, transparent 72%)",
  },
  {
    id: 1,
    name: "sphere",
    fog: ["#1a0a08", 4, 28],
    ambient: "#2a1510",
    vignette:
      "linear-gradient(102deg, rgba(20,8,5,0.92) 0%, rgba(40,15,8,0.5) 50%, transparent 75%)",
  },
  {
    id: 2,
    name: "holographic",
    fog: ["#0a0618", 3, 26],
    ambient: "#12082a",
    vignette:
      "linear-gradient(180deg, rgba(10,5,20,0.85) 0%, rgba(5,2,15,0.4) 50%, rgba(0,0,0,0.9) 100%)",
  },
  {
    id: 3,
    name: "grid",
    fog: ["#000510", 6, 30],
    ambient: "#020818",
    vignette:
      "radial-gradient(ellipse at 50% 40%, transparent 0%, rgba(0,5,16,0.85) 70%)",
  },
  {
    id: 4,
    name: "chamber",
    fog: ["#050510", 4, 24],
    ambient: "#080818",
    vignette:
      "linear-gradient(102deg, rgba(0,0,0,0.9) 0%, rgba(0,10,30,0.5) 50%, transparent 70%)",
  },
];
