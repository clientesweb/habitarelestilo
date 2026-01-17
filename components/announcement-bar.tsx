"use client"

export function AnnouncementBar() {
  const announcements = [
    "✦ 3 y 6 cuotas sin interés ✦",
    "✦ Envíos a todo el país ✦",
    "✦ 10% OFF en transferencia directa ✦",
  ]

  // Duplicamos los anuncios para crear el efecto infinito
  const duplicatedAnnouncements = [...announcements, ...announcements, ...announcements, ...announcements]

  return (
    <div className="bg-primary text-primary-foreground overflow-hidden whitespace-nowrap">
      <div className="animate-marquee inline-flex py-2.5">
        {duplicatedAnnouncements.map((text, index) => (
          <span key={index} className="mx-8 text-xs sm:text-sm font-medium tracking-wider uppercase">
            {text}
          </span>
        ))}
      </div>
    </div>
  )
}
