// src/data/moments.ts
export type Moment = {
    id: string;
    title: string;
    date: string;
    place?: string;
    image: string;
    width: number;
    height: number;
    category: "trips" | "special" | "everyday";
    description?: string;
};

export const moments: Moment[] = [
    {
        id: '1',
        title: 'Jardin',
        date: '2026-09-19',
        place: 'Jardin, Colombia',
        image: '/images/2026-09-19-1.jpeg',
        category: "trips",
        width: 1524,
        height: 2032
    },
    {
        id: '2',
        title: 'Reconciliación',
        date: '2026-04-04',
        place: 'Medellin, Colombia',
        image: '/images/2026-04-04-1.jpeg',
        category: "special",
        width: 1524,
        height: 2032
    },
    {
        id: '3',
        title: 'Noche de cine',
        date: '2026-10-01',
        place: 'Via Santa fe de antioquia',
        image: '/images/2026-10-01-1.JPG',
        category: "trips",
        width: 900,
        height: 966
    },
    {
        id: '4',
        title: 'Ojitos Hermosos',
        date: '2026-08-29',
        place: 'Maxitodo',
        image: '/images/2026-08-29-1.PNG',
        category: "everyday",
        width: 1179,
        height: 1179
    },
    {
        id: '5',
        title: 'La primera de muchas',
        date: '2025-09-28',
        place: 'Bello, Colombia',
        image: '/images/2025-09-28-1.JPG',
        category: "special",
        width: 900,
        height: 1600
    },
    {
        id: '6',
        title: 'Una propuesta indecorosa',
        date: '2025-12-21',
        place: 'Medellin, Colombia',
        image: '/images/2025-12-21-1.JPG',
        category: "special",
        width: 1600,
        height: 1200
    },
];