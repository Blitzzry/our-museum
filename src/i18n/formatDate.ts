const formatter = new Intl.DateTimeFormat("es-CO", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
})

/** "2026-09-19" → "19 de septiembre de 2026". Dates are calendar days, so they are read as UTC. */
export function formatDate(isoDate: string): string {
    const date = new Date(`${isoDate}T00:00:00Z`)
    return Number.isNaN(date.getTime()) ? isoDate : formatter.format(date)
}
