// The map beside "Where my work is rooted". Town or area level only: never a street, plot or coordinate of a site.
// The pictures are drawn in Web Mercator from open elevation data; these edges must match the drawing.
import type { ImageMetadata } from 'astro';
import gauteng from '../assets/map/close-gauteng.jpg';
import durban from '../assets/map/close-durban.jpg';
import capeTown from '../assets/map/close-cape-town.jpg';

const WEST = -19.5, EAST = 52.5, NORTH = 38.2, SOUTH = -36.6;
const my = (lat: number) => Math.asinh(Math.tan((lat * Math.PI) / 180));

/** Longitude and latitude to a percentage of the picture of Africa. */
export const at = (lon: number, lat: number) => ({
  x: ((lon - WEST) / (EAST - WEST)) * 100,
  y: ((my(NORTH) - my(lat)) / (my(NORTH) - my(SOUTH))) * 100
});

type Side = 'l' | 'r' | 't' | 'b';
/** A dot always stands on its true place. Where names would run into each other, move the label with side, never the dot. */
export type Mark = { lon: number; lat: number; label: string; more?: string; side: Side; minor?: boolean };
/** A window on one city, drawn larger, so that places close together keep their true positions. edges must match the picture. */
export type Close = { key: string; title: string; img: ImageMetadata; edges: [number, number, number, number]; km: number; marks: Mark[] };
export type Trip = { caption: string; view: [number, number, number, number]; marks: Mark[]; close?: Close[] };
/** Longitude and latitude to a percentage of a window. */
export const within = ([w, n, e, s]: Close['edges'], lon: number, lat: number) => ({ x: ((lon - w) / (e - w)) * 100, y: ((my(n) - my(lat)) / (my(n) - my(s))) * 100 });
/** How much of a window's width a distance takes up, in percent. */
export const share = ([w, n, e, s]: Close['edges'], km: number) => (km / ((e - w) * 111.32 * Math.cos(((n + s) / 2) * Math.PI / 180))) * 100;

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

export const trips: Record<string, Trip> = {
  lithos: { caption: 'One farm', view: [14, -30, 25, -36.4], marks: [{ lon: 18.92, lat: -34.15, label: 'Sir Lowry’s Pass', side: 'r' }] },
  pachamama: { caption: 'One forest', view: [17.5, -30, 28.5, -36.4], marks: [{ lon: 22.92, lat: -33.92, label: 'Kraaibosch', side: 't' }] },
  greenZones: {
    caption: '10 green zones, 4 cities',
    view: [10, -20.5, 38, -37],
    marks: [
      { lon: 28.03, lat: -25.95, label: 'Johannesburg and Pretoria', side: 'r' },
      { lon: 31.0, lat: -29.8, label: 'Durban', side: 'r' },
      { lon: 18.52, lat: -34.04, label: 'Cape Town', side: 'r' }
    ],
    // The middle of each suburb or township, from its public entry on Wikipedia. Never the site itself.
    close: [
      { key: 'gauteng', title: 'Johannesburg and Pretoria', img: gauteng, edges: [27.25, -25.3189, 28.65, -26.5777], km: 20, marks: [
        { lon: 28.1, lat: -25.5236, label: 'Soshanguve', side: 't' },
        { lon: 27.98, lat: -25.62, label: 'Ga-Rankuwa', side: 'l' },
        { lon: 28.0962, lat: -26.1038, label: 'Alexandra', more: 'Suthani and Ndoni', side: 'l' },
        { lon: 27.896, lat: -26.289, label: 'Eldorado Park', side: 'l' },
        { lon: 27.808, lat: -26.381, label: 'Lawley', side: 'r' }
      ] },
      { key: 'durban', title: 'Durban', img: durban, edges: [30.76, -29.6292, 31.18, -29.9026], km: 10, marks: [
        { lon: 30.933, lat: -29.683, label: 'Inanda', side: 'l' },
        { lon: 31.0386, lat: -29.8488, label: 'North Beach', side: 'l' }
      ] },
      { key: 'cape', title: 'Cape Town', img: capeTown, edges: [18.33, -33.9144, 18.75, -34.1754], km: 10, marks: [
        { lon: 18.55, lat: -34.017, label: 'Philippi', side: 'r' },
        { lon: 18.4864, lat: -34.0706, label: 'Lavender Hill', side: 'b' }
      ] }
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
