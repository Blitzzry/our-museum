"use client"

import es from "@/i18n/es.json"
import { moments } from "@/data/moments"
import styles from "./history.module.css"
import { Frame } from "@/components/frame/Frame"
import { imageRatioCalculator } from "@/components/frame/frameUtils"

export default function History() {
  const sortedMoments = moments.sort((a, b) => {
    return new Date(a.date).getTime() - new Date(b.date).getTime();
  });
  return (
    <div className={styles.timelineViewport}>
      <section className={styles.timelineCanvas}
        style={{
          gridTemplateColumns: `var(--intro-width) repeat(${moments.length}, max-content)`,
        }}>
        <header className={styles.intro}>
          <h1 className="title">{es.history.title}</h1>
          <p className="secondaryText">{es.history.description}</p>
        </header>

        <div className={styles.timelineLine} />
        {sortedMoments.map((moment, index) => {
          return (
            <div
              key={moment.id}
              className={`${styles.memory} ${index % 2 === 0 ? styles.bottom : styles.top
                }`}
              style={{
                gridColumn: index + 2,
              }}
            >
              <Frame
                src={moment.image}
                title={moment.title}
                preset={imageRatioCalculator(moment.width, moment.height)}
              />

              <h3>{moment.title}</h3>
              <p>{moment.date}</p>
            </div>
          );
        })}

      </section>
    </div>
  )
}