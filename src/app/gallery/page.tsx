"use client"

import { startTransition, useState, ViewTransition } from "react"
import { moments, type Moment } from "@/data/moments"
import es from "@/i18n/es.json"
import { formatDate } from "@/i18n/formatDate"
import {
    Images,
    Users,
    Camera,
    Star
} from "lucide-react"
import styles from "./gallery.module.css";
import { Frame } from "@/components/frame/Frame"
import { imageRatioCalculator } from "@/components/frame/frameUtils"
import { Lightbox } from "@/components/lightbox/Lightbox"
import { PageTransition } from "@/components/PageTransition"

type CategoryId = "all" | Moment["category"]

const categories: { id: CategoryId; name: string; icon: typeof Images }[] = [
    { id: "all", name: es.gallery.filters.all, icon: Images },
    { id: "trips", name: es.gallery.filters.trips, icon: Camera },
    { id: "special", name: es.gallery.filters.special, icon: Star },
    { id: "everyday", name: es.gallery.filters.everyday, icon: Users },
]

function momentsIn(category: CategoryId): Moment[] {
    return category === "all"
        ? moments
        : moments.filter((moment) => moment.category === category)
}

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState<CategoryId>("all")
    const [openIndex, setOpenIndex] = useState<number | null>(null)
    const visible = momentsIn(activeCategory)

    return (
        <PageTransition>
        <div className="w-full h-full min-h-0 flex flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
            <aside className={styles.sidebar}>
                <header className="flex flex-col gap-3">
                    <span className="eyebrow">{es.gallery.eyebrow}</span>
                    <h1 className="title m-0">{es.gallery.title}</h1>
                    <p className="secondaryText m-0">{es.gallery.description}</p>
                </header>
                <div className={styles.filters} role="group" aria-label={es.gallery.eyebrow}>
                    {categories.map((category) => {
                        const Icon = category.icon
                        const isActive = activeCategory === category.id
                        return (
                            <button
                                key={category.id}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => {
                                    setOpenIndex(null)
                                    // A transition, so the keyed <ViewTransition> below
                                    // crossfades the old wall into the new one.
                                    startTransition(() => setActiveCategory(category.id))
                                }}
                                className={`${styles.filterButton} ${isActive ? styles.active : ""}`}
                            >
                                <Icon size={15} strokeWidth={1.8} aria-hidden="true" />
                                <span>{category.name}</span>
                                <span className={styles.count}>
                                    {momentsIn(category.id).length}
                                </span>
                            </button>
                        )
                    })}
                </div>
            </aside>

            <ViewTransition key={activeCategory} enter="swap" exit="swap" default="none">
            <section className={styles.wall}>
                {visible.length === 0 ? (
                    <div className="col-span-full flex flex-col items-center gap-2 py-24 text-center">
                        <p className="caption-title m-0">{es.gallery.emptyTitle}</p>
                        <p className="secondaryText m-0">{es.gallery.emptyDescription}</p>
                    </div>
                ) : (
                    visible.map((moment, index) => (
                        <button
                            key={moment.id}
                            type="button"
                            className={`${styles.piece} spotlight`}
                            onClick={() => setOpenIndex(index)}
                            aria-label={`${es.gallery.openPhoto}: ${moment.title}`}
                        >
                            <Frame
                                src={moment.image}
                                title={moment.title}
                                preset={imageRatioCalculator(moment.width, moment.height)}
                            />
                            <span className="caption">
                                <span className="caption-title">{moment.title}</span>
                                <span className="caption-meta">{formatDate(moment.date)}</span>
                            </span>
                        </button>
                    ))
                )}
            </section>
            </ViewTransition>

            <Lightbox moments={visible} index={openIndex} onChange={setOpenIndex} />
        </div>
        </PageTransition>
    )
}
