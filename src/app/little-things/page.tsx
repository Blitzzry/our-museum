"use client"

import { useState } from "react"
import es from "@/i18n/es.json"
import { littleThings } from "@/data/littleThings"
import { PageTransition } from "@/components/PageTransition"
import styles from "./littleThings.module.css"

export default function LittleThings() {
    // Placards that have been turned over at least once (for the count),
    // and the ones showing their back right now.
    const [seen, setSeen] = useState<Set<string>>(() => new Set())
    const [turned, setTurned] = useState<Set<string>>(() => new Set())

    function toggle(id: string) {
        setTurned((current) => {
            const next = new Set(current)
            if (next.has(id)) next.delete(id)
            else next.add(id)
            return next
        })
        setSeen((current) => (current.has(id) ? current : new Set(current).add(id)))
    }

    return (
        <PageTransition>
            <div className={styles.page}>
            <div className={styles.content}>
                <header className={styles.header}>
                    <span className="eyebrow">{es.littleThings.eyebrow}</span>
                    <h1 className="title m-0">{es.littleThings.title}</h1>
                    <p className="secondaryText m-0">{es.littleThings.description}</p>
                    <p className="caption-meta m-0" aria-live="polite">
                        {es.littleThings.progress
                            .replace("{count}", String(seen.size))
                            .replace("{total}", String(littleThings.length))}
                    </p>
                </header>

                <ul className={styles.collection}>
                    {littleThings.map(({ id, icon: Icon, title, detail }, index) => {
                        const isTurned = turned.has(id)
                        return (
                            <li key={id}>
                                <button
                                    type="button"
                                    className={`${styles.placard} spotlight`}
                                    aria-pressed={isTurned}
                                    onClick={() => toggle(id)}
                                >
                                    <span className={styles.inner} data-turned={isTurned || undefined}>
                                        <span className={`${styles.face} ${styles.front}`} aria-hidden={isTurned}>
                                            <span className="caption-meta">
                                                N.º {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span className={styles.icon}>
                                                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                                            </span>
                                            <span className={styles.name}>{title}</span>
                                            <span className={styles.hint}>{es.littleThings.hint}</span>
                                        </span>
                                        <span className={`${styles.face} ${styles.back}`} aria-hidden={!isTurned}>
                                            <span className={styles.detail}>{detail}</span>
                                            <span className="caption-meta">{title}</span>
                                        </span>
                                    </span>
                                </button>
                            </li>
                        )
                    })}
                </ul>

                <p className={`${styles.ending} signature`}>{es.littleThings.signature}</p>
            </div>
            </div>
        </PageTransition>
    )
}
