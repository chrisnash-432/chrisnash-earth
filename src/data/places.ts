// The map beside "Where my work is rooted". Town or area level only: never a street, plot or coordinate of a site.
// The two pictures are drawn in Web Mercator from open elevation data; these edges must match the drawing.
const WEST = -19.5, EAST = 52.5, NORTH = 38.2, SOUTH = -36.6;
const my = (lat: number) => Math.asinh(Math.tan((lat * Math.PI) / 180));

/** Longitude and latitude to a percentage of the picture of Africa. */
export const at = (lon: number, lat: number) => ({
  x: ((lon - WEST) / (EAST - WEST)) * 100,
  y: ((my(NORTH) - my(lat)) / (my(NORTH) - my(SOUTH))) * 100
});

type Side = 'l' | 'r' | 't' | 'b';
/** dx and dy, in pixels, spread marks that share a city, so that every name can be read. */
export type Mark = { lon: number; lat: number; label: string; side: Side; dx?: number; dy?: number; minor?: boolean };
export type Trip = { caption: string; view: [number, number, number, number]; marks: Mark[] };

export const overview: Mark[] = [
  { lon: 36.75, lat: -1.2, label: 'Nairobi', side: 'r' },
  { lon: 35.55, lat: -15.95, label: 'Mulanje', side: 'r' },
  { lon: 28.05, lat: -26.15, label: 'Johannesburg', side: 'l' },
  { lon: 31.0, lat: -29.85, label: 'Durban', side: 'r' },
  { lon: 26.93, lat: -32.59, label: 'Hogsback', side: 'r', minor: true },
  { lon: 23.1, lat: -33.95, label: 'Garden Route', side: 'b', minor: true },
  { lon: 18.5, lat: -33.95, label: 'Cape Town', side: 'l' },
  { lon: -11.8, lat: 8.5, label: 'Sierra Leone', side: 'r' }
];

const CAPE = { lon: 18.55, lat: -34.03 }, JOBURG = { lon: 28.0, lat: -26.2 }, PRETORIA = { lon: 28.05, lat: -25.57 }, DURBAN = { lon: 31.0, lat: -29.8 };

export const trips: Record<string, Trip> = {
  lithos: { caption: 'One farm', view: [14, -30, 25, -36.4], marks: [{ lon: 18.92, lat: -34.15, label: 'Sir Lowry’s Pass', side: 'r' }] },
  pachamama: { caption: 'One forest', view: [17.5, -30, 28.5, -36.4], marks: [{ lon: 22.92, lat: -33.92, label: 'Kraaibosch', side: 't' }] },
  greenZones: {
    caption: '10 green zones, 4 cities',
    view: [10, -22.6, 38, -36.4],
    marks: [
      { ...PRETORIA, label: 'Soshanguve', side: 'r', dx: 12, dy: -32 },
      { ...PRETORIA, label: 'Ga-Rankuwa', side: 'r', dx: 12, dy: -5 },
      { ...JOBURG, label: 'Alexandra, Suthani', side: 'l', dx: -14, dy: -32 },
      { ...JOBURG, label: 'Alexandra, Ndoni', side: 'l', dx: -14, dy: -5 },
      { ...JOBURG, label: 'Eldorado Park', side: 'l', dx: -14, dy: 22 },
      { ...JOBURG, label: 'Lawley', side: 'l', dx: -14, dy: 49 },
      { ...DURBAN, label: 'Inanda', side: 'l', dx: -10, dy: -11 },
      { ...DURBAN, label: 'North Beach', side: 'l', dx: -6, dy: 16 },
      { ...CAPE, label: 'Philippi', side: 'l', dx: -8, dy: -13 },
      { ...CAPE, label: 'Lavender Hill', side: 'l', dx: -8, dy: 14 }
    ]
  },
  forests: {
    caption: '4 places',
    view: [13, -12.6, 41, -36.4],
    marks: [
      { lon: 19.45, lat: -34.56, label: 'Uilenkraal', side: 'l' },
      { lon: 23.37, lat: -34.0, label: 'Garden Route', side: 'b' },
      { lon: 26.93, lat: -32.59, label: 'Hogsback', side: 'r' },
      { lon: 35.55, lat: -15.95, label: 'Mulanje', side: 'l' }
    ]
  },
  nairobi: { caption: 'One method, two countries', view: [6, 8, 54, -38], marks: [{ lon: 36.75, lat: -1.2, label: 'Nairobi', side: 'r' }, { lon: 18.95, lat: -33.88, label: 'Cape Winelands', side: 'r' }] },
  // Town level only: the mark is Plettenberg Bay, not the farm.
  'plett-farm': { caption: 'One farm', view: [17.5, -30, 28.5, -36.4], marks: [{ lon: 23.37, lat: -34.05, label: 'Plettenberg Bay', side: 'r' }] },
  // Country level only: the mark is the middle of Sierra Leone, not the project site.
  matamp: { caption: 'One city, marked by country', view: [-19, 18, 5, 0], marks: [{ lon: -11.8, lat: 8.5, label: 'Sierra Leone', side: 'r' }] }
};
