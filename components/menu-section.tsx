"use client"

import { useState } from "react"
import { motion } from "framer-motion"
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
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  const activeSection = menuData.sections.find((section) => section.title === categoryMap[activeCategory])

  return (
    <section id="menu" className="border-b py-12 md:py-24">
      <div className="mx-auto max-w-6xl px-4">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold md:text-4xl">Menu</h2>

          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => {
                  setActiveCategory(category)
                  setExpandedIndex(null)
                }}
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
                {activeSection.items.map((item, index) => {
                  const isExpanded = expandedIndex === index
                  return (
                    <motion.div
                      key={index}
                      layout
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      <Card className="overflow-hidden">
                        <CardContent className="p-4 sm:p-6">
                          <motion.div
                            layout
                            className={`flex ${isExpanded ? "flex-col" : "items-center gap-4"}`}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                          >
                            <motion.div
                              layout
                              onClick={() => setExpandedIndex(isExpanded ? null : index)}
                              className={`cursor-pointer overflow-hidden bg-muted ${isExpanded ? "mx-auto" : ""}`}
                              animate={{
                                width: isExpanded ? 256 : 80,
                                height: isExpanded ? 256 : 80,
                                borderRadius: isExpanded ? 8 : 9999,
                              }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              style={{ order: isExpanded ? 1 : 2 }}
                              whileHover={{ opacity: 0.8 }}
                            >
                              <motion.img
                                src={
                                  dishImages[item.name] ||
                                  `/.jpg?height=400&width=400&query=${encodeURIComponent(item.name + " Thai dish top view") || "/placeholder.svg"}`
                                }
                                alt={item.name}
                                className="h-full w-full object-cover"
                                animate={{
                                  rotate: isExpanded ? 0 : 360,
                                }}
                                transition={
                                  isExpanded
                                    ? { duration: 0.5, ease: "easeInOut" }
                                    : { duration: 20, repeat: Infinity, ease: "linear" }
                                }
                              />
                            </motion.div>

                            <motion.div
                              layout
                              className="flex-1 min-w-0"
                              animate={{
                                width: isExpanded ? "100%" : "auto",
                              }}
                              transition={{ duration: 0.5, ease: "easeInOut" }}
                              style={{ order: isExpanded ? 2 : 1 }}
                            >
                              <motion.div
                                className="flex items-start justify-between gap-4 mb-2"
                                animate={{ marginTop: isExpanded ? 16 : 0 }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                              >
                                <motion.h4
                                  animate={{
                                    fontSize: isExpanded ? "1.125rem" : "1rem",
                                  }}
                                  transition={{ duration: 0.5, ease: "easeInOut" }}
                                  className="font-semibold"
                                >
                                  {item.name}
                                </motion.h4>
                                {item.price && (
                                  <div className="shrink-0 font-semibold text-sm sm:text-base">
                                    £{item.price.toFixed(2)}
                                  </div>
                                )}
                              </motion.div>
                              {item.description && (
                                <motion.p
                                  className="text-sm sm:text-base leading-relaxed text-muted-foreground"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.5, delay: 0.2 }}
                                >
                                  {item.description}
                                </motion.p>
                              )}
                              {item.alt_option && (
                                <motion.p
                                  className="mt-1 text-xs text-muted-foreground italic"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.5, delay: 0.3 }}
                                >
                                  {item.alt_option}
                                </motion.p>
                              )}
                              {item.prices_by_protein && (
                                <motion.div
                                  className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs sm:text-sm"
                                  initial={{ opacity: 0 }}
                                  animate={{ opacity: 1 }}
                                  transition={{ duration: 0.5, delay: 0.4 }}
                                >
                                  {Object.entries(item.prices_by_protein).map(([protein, price]) => (
                                    <span key={protein} className="text-muted-foreground">
                                      {protein}: <span className="font-medium text-foreground">£{price.toFixed(2)}</span>
                                    </span>
                                  ))}
                                </motion.div>
                              )}
                            </motion.div>
                          </motion.div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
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
    </section>
  )
}
