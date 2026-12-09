import es from "@/i18n/es.json"
import Image from "next/image"
import Link from "next/link"
import styles from "./home.module.css"
import { PageTransition } from "@/components/PageTransition"

export default function Home() {
  return (
    <PageTransition>
    <div className="h-full w-full grid grid-rows-[minmax(0,1fr)_auto] lg:grid-rows-1 lg:grid-cols-3 lg:items-center">
      <div className="order-2 lg:order-1 px-6 sm:px-12 py-10 lg:py-0 flex flex-col justify-center gap-5 relative z-10">
        <span className="eyebrow">{es.home.eyebrow}</span>
        <h1 className="title max-w-[10ch] m-0">
          {es.home.title}
        </h1>
        <p className="secondaryText max-w-[36ch] m-0">
          {es.home.description}
        </p>
        <Link href="/history" transitionTypes={["nav-forward"]} className="btn-primary mt-2">
          {es.home.primaryButton}
          <span aria-hidden="true">→</span>
        </Link>
        <span className="signature mt-4">{es.home.signature}</span>
      </div>
      <section className={`${styles.heroImage} order-1 lg:order-2 h-full w-full relative lg:col-span-2 min-h-[42vh]`}>
        <Image
          src="/images/home.PNG"
          fill
          alt="Nuestra fotografía de portada"
          className="object-cover"
          priority
          sizes="(min-width: 1024px) 67vw, 100vw"
        />
      </section>
    </div>
    </PageTransition>
  )
}
