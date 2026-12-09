"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import es from "@/i18n/es.json"
import { moments } from "@/data/moments"
import { formatDate } from "@/i18n/formatDate"
import styles from "./history.module.css"
import { Frame } from "@/components/frame/Frame"
import { imageRatioCalculator } from "@/components/frame/frameUtils"
import { PageTransition } from "@/components/PageTransition"

// Sorted copy: `moments` itself keeps its order for the other pages.
const sortedMoments = [...moments].sort(
  (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
)

export default function History() {
  const viewportRef = useRef<HTMLDivElement>(null)

  // Each memory fades in as it enters the corridor.
  useEffect(() => {
    const root = viewportRef.current
    if (!root) return
    const items = root.querySelectorAll<HTMLElement>(".reveal")
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        }
      },
      { root, rootMargin: "0px 10% 0px 0px", threshold: 0.15 }
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <PageTransition>
    <div ref={viewportRef} className={styles.timelineViewport}>
      <section className={styles.timelineCanvas}
        style={{
          gridTemplateColumns: `var(--intro-width) repeat(${sortedMoments.length}, max-content) var(--end-width)`,
        }}>
        <header className={styles.intro}>
          <span className="eyebrow">{es.history.eyebrow}</span>
          <h1 className="title">{es.history.title}</h1>
          <p className="secondaryText">{es.history.description}</p>
          <p className={styles.scrollHint}>
            {es.history.scrollHint}
            <ArrowRight size={14} strokeWidth={1.6} aria-hidden="true" />
          </p>
        </header>

        <div className={styles.timelineLine} />
        {sortedMoments.map((moment, index) => {
          return (
            <article
              key={moment.id}
              className={`${styles.memory} reveal ${index % 2 === 0 ? styles.bottom : styles.top
                }`}
              style={{
                gridColumn: index + 2,
              }}
            >
              <span className={styles.dot} aria-hidden="true" />
              <div className="spotlight">
                <Frame
                  src={moment.image}
                  title={moment.title}
                  preset={imageRatioCalculator(moment.width, moment.height)}
                />
              </div>
              <div className="caption">
                <h3 className="caption-title m-0">{moment.title}</h3>
                <p className="caption-meta m-0">
                  <time dateTime={moment.date}>{formatDate(moment.date)}</time>
                </p>
                {moment.place && <p className={styles.place}>{moment.place}</p>}
              </div>
            </article>
          );
        })}

        <footer className={styles.end} style={{ gridColumn: sortedMoments.length + 2 }}>
          <p className="signature m-0">{es.home.signature}</p>
        </footer>
      </section>
    </div>
    </PageTransition>
  )
}
