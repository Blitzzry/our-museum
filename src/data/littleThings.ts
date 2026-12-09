// src/data/littleThings.ts
// The small details: each placard shows a title and turns over to reveal
// the detail. Change the words (and the lucide icon) to your own.
import {
    Eye,
    Film,
    Footprints,
    Hand,
    Laugh,
    MessageCircleHeart,
    Moon,
    Music,
    type LucideIcon,
} from "lucide-react"

export type LittleThing = {
    id: string;
    icon: LucideIcon;
    /** Front of the placard: a few words. */
    title: string;
    /** Back of the placard: the detail itself. */
    detail: string;
};

export const littleThings: LittleThing[] = [
    {
        id: "ojitos",
        icon: Eye,
        title: "Tus ojitos",
        detail: "Cómo se te achinan cuando te ríes de verdad. Podría mirarlos todo el día.",
    },
    {
        id: "buenos-dias",
        icon: MessageCircleHeart,
        title: "Los buenos días",
        detail: "Ese primer mensaje de la mañana que me cambia el día antes de empezarlo.",
    },
    {
        id: "mano",
        icon: Hand,
        title: "Tu mano",
        detail: "Cómo buscas mi mano sin pensarlo cuando caminamos juntos.",
    },
    {
        id: "cine",
        icon: Film,
        title: "Noches de cine",
        detail: "Que la película casi nunca importe, porque lo mejor es estar contigo en el sofá.",
    },
    {
        id: "risa",
        icon: Laugh,
        title: "Tu risa",
        detail: "Que te rías de mis chistes malos, incluso cuando ya te los sabes.",
    },
    {
        id: "paseos",
        icon: Footprints,
        title: "Los paseos sin plan",
        detail: "Perdernos un poco, parar donde nos provoque y volver con fotos de todo.",
    },
    {
        id: "canciones",
        icon: Music,
        title: "Nuestras canciones",
        detail: "Que ya haya canciones que no puedo escuchar sin pensar en ti.",
    },
    {
        id: "buenas-noches",
        icon: Moon,
        title: "Las buenas noches",
        detail: "Quedarnos hablando hasta tarde aunque los dos tengamos sueño.",
    },
];
