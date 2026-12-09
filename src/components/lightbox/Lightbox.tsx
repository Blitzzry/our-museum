"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { Moment } from "@/data/moments"
import es from "@/i18n/es.json"
import { formatDate } from "@/i18n/formatDate"
import styles from "./lightbox.module.css"

type LightboxProps = {
    moments: Moment[];
    /** Index of the open photo in `moments`, or null when closed. */
    index: number | null;
    onChange: (index: number | null) => void;
};

/**
 * Full-size view of one photo, on a native <dialog>: focus stays inside,
 * Escape closes, ← and → move through `moments`.
 */
export function Lightbox({ moments, index, onChange }: LightboxProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)
    const count = moments.length

    // Keep showing the last photo after `index` goes null, so the closing
    // fade has content to fade (the dialog stays mounted while it animates out).
    const [shownIndex, setShownIndex] = useState<number | null>(index)
    if (index !== null && index !== shownIndex) setShownIndex(index)
    const isOpen = index !== null
    const moment = shownIndex === null ? null : moments[shownIndex] ?? null

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return
        if (isOpen && !dialog.open) dialog.showModal()
        if (!isOpen && dialog.open) dialog.close()
    }, [isOpen])

    useEffect(() => {
        if (index === null) return
        function onKey(event: KeyboardEvent) {
            if (event.key === "ArrowRight") onChange(((index as number) + 1) % count)
            if (event.key === "ArrowLeft") onChange(((index as number) - 1 + count) % count)
        }
        window.addEventListener("keydown", onKey)
        return () => window.removeEventListener("keydown", onKey)
    }, [index, count, onChange])

    return (
        <dialog
            ref={dialogRef}
            className={styles.dialog}
            aria-label={moment?.title}
            onClose={() => onChange(null)}
            onClick={(event) => {
                // A click on the backdrop (the dialog itself, not its content) closes it.
                if (event.target === event.currentTarget) onChange(null)
            }}
        >
            {moment && (
                <div className={styles.content}>
                    <figure className={styles.figure}>
                        <div className={styles.photo}>
                            <Image
                                key={moment.id}
                                src={moment.image}
                                alt={moment.title}
                                width={moment.width}
                                height={moment.height}
                                sizes="(min-width: 1024px) 70vw, 100vw"
                            />
                        </div>
                        <figcaption className={styles.caption}>
                            <span className="caption-meta">
                                {formatDate(moment.date)}
                                {moment.place ? ` · ${moment.place}` : ""}
                            </span>
                            <h2 className={styles.title}>{moment.title}</h2>
                            {moment.description && (
                                <p className="secondaryText m-0">{moment.description}</p>
                            )}
                            <span className="caption-meta">
                                {(shownIndex as number) + 1} / {count}
                            </span>
                        </figcaption>
                    </figure>

                    <button
                        type="button"
                        className={`${styles.control} ${styles.close}`}
                        onClick={() => onChange(null)}
                        aria-label={es.common.buttons.close}
                    >
                        <X size={20} strokeWidth={1.6} aria-hidden="true" />
                    </button>
                    {count > 1 && (
                        <>
                            <button
                                type="button"
                                className={`${styles.control} ${styles.prev}`}
                                onClick={() => onChange(((shownIndex as number) - 1 + count) % count)}
                                aria-label={es.common.buttons.previous}
                            >
                                <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
                            </button>
                            <button
                                type="button"
                                className={`${styles.control} ${styles.next}`}
                                onClick={() => onChange(((shownIndex as number) + 1) % count)}
                                aria-label={es.common.buttons.next}
                            >
                                <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
                            </button>
                        </>
                    )}
                </div>
            )}
        </dialog>
    )
}
