import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"

const PartialStar = ({ fillPercentage }: { fillPercentage: number }) => (
  <div className="relative inline-block h-4 w-4 sm:h-5 sm:w-5">
    <Star className="absolute h-4 w-4 sm:h-5 sm:w-5 text-gray-300" fill="#D3D3D3" />
    <div className="absolute overflow-hidden" style={{ width: `${fillPercentage}%`, height: '100%' }}>
      <Star className="h-4 w-4 sm:h-5 sm:w-5" style={{fill: '#FBBC04', color: '#FBBC04'}} />
    </div>
  </div>
)

const getRoundedStarFill = (decimal: number) => {
  const rounded = Math.round(decimal * 2) / 2
  if (rounded === 0) return 0
  if (rounded === 0.5) return 50
  return 100
}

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
          <div className="mb-8 text-center">
            <a
              href="https://www.google.com/search?q=star+of+siam+keswick+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium shadow-sm transition-all hover:shadow-md hover:border-gray-400 sm:px-5 sm:py-3"
            >
              <Image 
                src="/images/google-logo.svg" 
                alt="Google" 
                width={24} 
                height={24}
                className="h-5 w-5 sm:h-6 sm:w-6"
              />
              <span className="text-base font-semibold text-gray-900">Reviews</span>
              <span className="text-base font-semibold text-gray-900">4.3</span>
              <div className="flex gap-0.5">
                {[...Array(4)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5" style={{fill: '#FBBC04', color: '#FBBC04'}} />
                ))}
                {getRoundedStarFill(0.3) > 0 && <PartialStar fillPercentage={getRoundedStarFill(0.3)} />}
              </div>
            </a>
          </div>

          <div className="relative overflow-hidden">
            <div className="flex animate-scroll-left gap-4 md:gap-5">
              {/* First set of reviews */}
              {reviews.map((review, index) => (
                <a
                  key={`review-1-${index}`}
                  href="https://www.google.com/search?q=star+of+siam+keswick+reviews"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-[280px] flex-shrink-0"
                >
                  <Card className="h-full border-gray-200 shadow-sm transition-all hover:shadow-md hover:border-gray-300 rounded-lg">
                    <CardContent className="p-4">
                      <div className="mb-3 flex gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4" style={{fill: '#FBBC04', color: '#FBBC04'}} />
                        ))}
                      </div>
                      <p className="mb-3 text-sm leading-relaxed text-gray-700">{review.text}</p>
                      <p className="text-xs font-medium text-gray-900">— {review.author}</p>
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
                  className="block w-[280px] flex-shrink-0"
                >
                  <Card className="h-full border-gray-200 shadow-sm transition-all hover:shadow-md hover:border-gray-300 rounded-lg">
                    <CardContent className="p-4">
                      <div className="mb-3 flex gap-0.5">
                        {[...Array(review.rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4" style={{fill: '#FBBC04', color: '#FBBC04'}} />
                        ))}
                      </div>
                      <p className="mb-3 text-sm leading-relaxed text-gray-700">{review.text}</p>
                      <p className="text-xs font-medium text-gray-900">— {review.author}</p>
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
