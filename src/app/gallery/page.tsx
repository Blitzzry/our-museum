"use client"

import { useState } from "react"
import { moments } from "@/data/moments"
import es from "@/i18n/es.json"
import {
    Images,
    Users,
    Camera,
    Star
} from "lucide-react"
import styles from "./gallery.module.css";
import { Frame } from "@/components/frame/Frame"
import { imageRatioCalculator } from "@/components/frame/frameUtils"

const categories = [
    {
        id: "all",
        name: es.gallery.filters.all,
        count: counter("all"),
        icon: Images
    },
    {
        id: "trips",
        name: es.gallery.filters.trips,
        count: counter("trips"),
        icon: Camera
    },
    {
        id: "special",
        name: es.gallery.filters.special,
        count: counter("special"),
        icon: Star
    },
    {
        id: "everyday",
        name: es.gallery.filters.everyday,
        count: counter("everyday"),
        icon: Users
    },
]

export default function Gallery() {
    const [activeCategory, setActiveCategory] = useState("all")
    return (
        <main className="w-full h-full flex gap-5">
            <aside className="w-full block max-w-[19rem]">
                <div className={`${styles.filters} w-13`}>
                    <span className="place-self-center title pt-3">{es.gallery.title}</span>
                    <span className="place-self-center px-4 py-3 text-center secondaryText">{es.gallery.description}</span>
                    <div className="px-1">
                        {categories.map((category) => {
                            const Icon = category.icon
                            const isActive = activeCategory === category.id
                            return (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`${styles.filterButton} ${isActive ? styles.active : ""
                                        }`}
                                >
                                    <Icon size={15} strokeWidth={1.8} />
                                    <span>{category.name}</span>
                                    <span className={styles.count}>
                                        {category.count}
                                    </span>
                                </button>
                            )
                        })}
                    </div>
                </div>
            </aside>
            <section className="flex-1 min-w-0 grid grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 px-12 items-start">
                {filterFrames(activeCategory)}
            </section>
        </main>
    )
}

function counter(categoryName: string): number {
    if (categoryName !== "all") {
        return moments.filter(
            moment => moment.category === categoryName
        ).length
    }
    return moments.length
}

function filterFrames(category: string) {
    const framesFiltered = moments.filter(moment => moment.category == category)
    if (category == 'all') {
        return (
            moments.map((moment) => (
                <div
                    key={moment.id}
                    className="mb-6 break-inside-avoid"
                >
                    <Frame
                        src={moment.image}
                        title={moment.title}
                        preset={imageRatioCalculator(moment.width, moment.height)}
                    />
                </div>
            ))
        )
    } else {
        return (
            framesFiltered.map((moment) => (
                <div
                    key={moment.id}
                    className="mb-6 break-inside-avoid"
                >
                    <Frame
                        src={moment.image}
                        title={moment.title}
                        preset={imageRatioCalculator(moment.width, moment.height)}
                    />
                </div>
            ))
        )
    }
}
