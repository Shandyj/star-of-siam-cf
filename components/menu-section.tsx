"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { menuData } from "@/lib/menu-data"

const categoryMap: Record<string, string> = {
  Starters: "Starters",
  Platters: "Sharing Platters",
  Salads: "Salads",
  Sides: "Sides & Extras",
  "Chef Specials": "Chef Specials",
  Curries: "Curries",
  "Stir Fries": "Stir Fry",
  "Fried Rice & Noodles": "Fried Rice & Noodles",
}

const categories = Object.keys(categoryMap)

const dishImages: Record<string, string> = {
  "Green Curry": "/images/dishes/green-curry.jpg",
  "Red Curry": "/images/dishes/red-curry.jpg",
  "Panang Curry": "/images/dishes/panang-curry.jpg",
  "Massaman Curry": "/images/dishes/massaman-curry.jpg",
  "Yellow Curry": "/images/dishes/yellow-curry.jpg",
  "Jungle Curry": "/images/dishes/jungle-curry.jpg",
  "Pineapple Curry": "/images/dishes/pineapple-curry.jpg",
  "Pad Thai": "/images/dishes/pad-thai.jpg",
  "Chicken Satay": "/images/dishes/chicken-satay.jpg",
  "Veg Spring Rolls": "/images/dishes/spring-rolls.jpg",
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("Curries")

  const activeSection = menuData.sections.find((section) => section.title === categoryMap[activeCategory])

  return (
    <section id="menu" className="border-b py-12 md:py-24">
      <div className="container px-4">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold md:text-4xl">Menu</h2>

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="text-xs sm:text-sm"
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>

          {activeSection && (
            <div className="space-y-6">
              <div className="mb-6">
                <h3 className="font-serif text-2xl font-semibold md:text-3xl">{activeSection.title}</h3>
                {activeSection.subtitle && (
                  <p className="mt-1 text-sm text-muted-foreground">{activeSection.subtitle}</p>
                )}
              </div>

              <div className="space-y-4">
                {activeSection.items.map((item, index) => (
                  <Card key={index} className="overflow-hidden transition-shadow hover:shadow-md">
                    <CardContent className="p-4 sm:p-6">
                      <div className="flex items-center gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-4 mb-2">
                            <h4 className="font-semibold text-base sm:text-lg">{item.name}</h4>
                            {item.price && (
                              <div className="shrink-0 font-semibold text-sm sm:text-base">
                                £{item.price.toFixed(2)}
                              </div>
                            )}
                          </div>
                          {item.description && (
                            <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                              {item.description}
                            </p>
                          )}
                          {item.alt_option && (
                            <p className="mt-1 text-xs text-muted-foreground italic">{item.alt_option}</p>
                          )}
                          {item.prices_by_protein && (
                            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm">
                              {Object.entries(item.prices_by_protein).map(([protein, price]) => (
                                <span key={protein} className="text-muted-foreground">
                                  {protein}: <span className="font-medium text-foreground">£{price.toFixed(2)}</span>
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-muted sm:h-24 sm:w-24">
                          <img
                            src={
                              dishImages[item.name] ||
                              `/.jpg?height=400&width=400&query=${encodeURIComponent(item.name + " Thai dish top view") || "/placeholder.svg"}`
                            }
                            alt={item.name}
                            className="h-full w-full object-cover animate-[spin_20s_linear_infinite]"
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {activeSection.protein_price_band && (
                <Card className="mt-6 bg-muted/50">
                  <CardContent className="p-4 sm:p-6">
                    <h4 className="mb-3 font-semibold text-sm sm:text-base">Choose Your Protein</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm">
                      {Object.entries(menuData.protein_price_bands[activeSection.protein_price_band]).map(
                        ([protein, price]) => (
                          <div key={protein} className="flex justify-between">
                            <span className="text-muted-foreground">{protein}</span>
                            <span className="font-medium">£{price.toFixed(2)}</span>
                          </div>
                        ),
                      )}
                    </div>
                  </CardContent>
                </Card>
              )}

              {(activeCategory === "Curries" || activeCategory === "Stir Fries") && (
                <div className="mt-6 rounded-lg border border-dashed bg-muted/30 p-4 text-center">
                  <p className="text-xs sm:text-sm text-muted-foreground">{menuData.notes.rice_policy}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
