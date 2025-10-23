import { Card, CardContent } from "@/components/ui/card"

const blogPosts = [
  {
    title: "The Secret to Perfect Pad Thai",
    description:
      "Discover the traditional techniques behind our most popular dish and what makes it authentically Thai.",
  },
  {
    title: "A Journey Through Thai Curry Pastes",
    description: "Learn about the different curry pastes we use and how each one creates unique flavors in our dishes.",
  },
]

export function BlogSection() {
  return (
    <section className="border-b bg-muted/30 py-16 md:py-24">
      <div className="container px-4">
        <div className="mx-auto max-w-3xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold md:text-4xl">From Our Kitchen</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {blogPosts.map((post, index) => (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardContent className="pt-6">
                  <h3 className="mb-3 font-serif text-xl font-semibold">{post.title}</h3>
                  <p className="leading-relaxed text-muted-foreground">{post.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
