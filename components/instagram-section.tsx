import Link from "next/link"
import { Instagram } from "lucide-react"

const instagramPosts = [
  { id: 1, image: "/fashion-outfit-minimalist-style-beige-tones-woman.jpg" },
  { id: 2, image: "/fashion-detail-texture-linen-fabric-closeup.jpg" },
  { id: 3, image: "/fashion-street-style-man-elegant-coat-earth-tones.jpg" },
  { id: 4, image: "/placeholder.svg?height=400&width=400" },
  { id: 5, image: "/placeholder.svg?height=400&width=400" },
  { id: 6, image: "/placeholder.svg?height=400&width=400" },
]

export function InstagramSection() {
  return (
    <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center text-center">
          <Instagram className="h-8 w-8 text-foreground" />
          <h2 className="mt-4 text-2xl font-light tracking-tight text-foreground sm:text-3xl">
            Síguenos en <span className="italic">Instagram</span>
          </h2>
          <Link
            href="https://instagram.com"
            target="_blank"
            className="mt-2 text-sm text-muted-foreground transition-colors hover:text-accent"
          >
            @habitarelestilo
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:mt-12 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {instagramPosts.map((post) => (
            <Link
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              className="group relative aspect-square overflow-hidden bg-muted"
            >
              <img
                src={post.image || "/placeholder.svg"}
                alt="Instagram post"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-foreground/0 transition-colors group-hover:bg-foreground/40">
                <Instagram className="h-6 w-6 text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
