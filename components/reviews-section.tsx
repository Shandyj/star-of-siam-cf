import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const reviews = [
  {
    rating: 5,
    text: "If you want something to fill you up, this is the place to go. Taste isn't sacrificed either, it has everything the size and the spice.",
    author: "Peter",
  },
  {
    rating: 5,
    text: "Food was amazing. ordered the Pad Thai and it was like a portal back to thailand!! highly reccomend",
    author: "Alice",
  },
  {
    rating: 5,
    text: "Real restaurant with REAL THAI chefs. never been disappointed. Everything on the menu exceeds expectations",
    author: "Rose",
  },
  {
    rating: 5,
    text: "Absolutely delicious! The green curry was perfectly balanced with just the right amount of spice. Will definitely be back.",
    author: "Michael",
  },
  {
    rating: 5,
    text: "Best Thai food in the Lake District! Fresh ingredients, authentic flavors, and generous portions. Highly recommend the Massaman curry.",
    author: "Sophie",
  },
  {
    rating: 5,
    text: "Chef Tu's cooking is exceptional. Every dish we tried was bursting with flavor. The spring rolls are a must-try!",
    author: "David",
  },
  {
    rating: 5,
    text: "Fantastic experience! The staff were friendly and the food arrived quickly. The Pad See Ew was incredible.",
    author: "Emma",
  },
  {
    rating: 5,
    text: "Authentic Thai cuisine at its finest. The Tom Yum soup was exactly like what I had in Bangkok. Outstanding!",
    author: "Oliver",
  },
]

export function ReviewsSection() {
  return (
    <section className="border-b py-12 md:py-20">
      <div className="container px-4">
        <div className="mx-auto max-w-5xl">
          <div className="mb-6 text-center sm:mb-8">
            <a
              href="https://www.google.com/search?q=star+of+siam+keswick+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-xs font-medium transition-colors hover:bg-accent sm:px-4 sm:text-sm"
            >
              <span>Google</span>
              <span className="font-semibold">4.3</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-primary text-primary sm:h-4 sm:w-4" />
                ))}
              </div>
            </a>
          </div>

          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left gap-4 md:gap-6">
              {/* First set of reviews */}
              {reviews.map((review, index) => (
                <a
                  key={`review-1-${index}`}
                  href="https://www.google.com/search?q=star+of+siam+keswick+reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-[180px] flex-shrink-0"
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-3">
                      <div className="mb-2 flex flex-wrap gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="break-words text-xs leading-relaxed text-muted-foreground">{review.text}</p>
                      <p className="mt-2 break-words text-xs font-medium">— {review.author}</p>
                    </CardContent>
                  </Card>
                </a>
              ))}
              {/* Duplicate set for seamless loop */}
              {reviews.map((review, index) => (
                <a
                  key={`review-2-${index}`}
                  href="https://www.google.com/search?q=star+of+siam+keswick+reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-[180px] flex-shrink-0"
                >
                  <Card className="h-full transition-shadow hover:shadow-lg">
                    <CardContent className="p-3">
                      <div className="mb-2 flex flex-wrap gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-primary text-primary" />
                        ))}
                      </div>
                      <p className="break-words text-xs leading-relaxed text-muted-foreground">{review.text}</p>
                      <p className="mt-2 break-words text-xs font-medium">— {review.author}</p>
                    </CardContent>
                  </Card>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
