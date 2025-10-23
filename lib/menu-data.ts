export const menuData = {
  notes: {
    rice_policy:
      "All curries and stir fries come with steamed rice. Swap to a different side +£1.00; without rice −£1.50.",
  },
  sections: [
    {
      title: "Starters",
      items: [
        {
          name: "Chicken Satay",
          description: "Chicken marinated with Thai herbs, grilled; served with peanut sauce.",
          price: 8.5,
        },
        {
          name: "Chicken Wings",
          description: "Fried crisp; salt, white pepper, garlic; sweet chilli sauce.",
          price: 8.0,
        },
        {
          name: "Pork Spare Ribs",
          description: "Slow-cooked marinated ribs, chef's BBQ sauce, sesame seeds.",
          price: 8.0,
        },
        {
          name: "Thai Dimsum",
          description: "Mixed pork and prawns with water chestnuts and spring onions; sweet soy vinegar.",
          price: 8.0,
        },
        {
          name: "Prawn Toast",
          description: "Chicken–prawn spread on toasted baguette with sesame; sweet chilli sauce.",
          price: 8.0,
        },
        {
          name: "Prawn Tempura",
          description: "King prawns deep fried in batter and panko; sweet chilli sauce.",
          price: 9.5,
        },
        { name: "Squid Tempura", description: "Deep-fried squid in batter and panko; sweet chilli sauce.", price: 9.0 },
        {
          name: "Thai Fish Cakes",
          description: "Fish with Thai herbs and spices, green beans, kaffir leaves.",
          price: 8.5,
        },
      ],
    },
    {
      title: "Vegetarian Starters",
      items: [
        {
          name: "Veg Tempura",
          description: "Mixed veg in light batter; tamarind sauce with crushed peanuts.",
          price: 6.75,
        },
        {
          name: "Veg Spring Rolls",
          description: "Carrots, cabbage, leek, glass noodles; sweet chilli sauce.",
          price: 6.95,
        },
        { name: "Veg Gyoza", description: "Mixed veg dumplings, fried; sweet chilli sauce.", price: 6.5 },
        {
          name: "Tung Tong",
          description: "Crispy parcels with potato, sweet potato, caramelised onions; light sweet chilli.",
          price: 6.75,
        },
      ],
    },
    {
      title: "Sharing Platters",
      items: [
        {
          name: "Mixed Platter (serves 2)",
          description:
            "Spring rolls, Chicken satay, Chicken wings, Prawn toast & Veg gyoza; sweet chilli & satay sauces.",
          price: 18.0,
          alt_option: "£10.00 for one",
        },
        {
          name: "Veg Platter (serves 2)",
          description: "Spring rolls, Veg gyoza, Veggie satay & Tung tong; sweet chilli & tamarind sauces.",
          price: 16.0,
        },
      ],
    },
    {
      title: "Soups",
      items: [
        {
          name: "Tom Yum",
          description: "Hot & sour with lemongrass, kaffir leaves, tomatoes, mushrooms and Thai herbs.",
          prices_by_protein: { Mushroom: 6.75, Chicken: 7.75, Prawn: 8.75, Seafood: 9.75 },
        },
        {
          name: "Tom Kha",
          description: "Coconut-milk soup with lemongrass, galangal, tomatoes, coriander, lime leaves & mushrooms.",
          prices_by_protein: { Mushroom: 6.75, Chicken: 7.75, Prawn: 8.75, Seafood: 9.75 },
        },
      ],
    },
    {
      title: "Salads",
      items: [
        {
          name: "Papaya Salad",
          description: "Papaya, carrots, tomatoes, green beans, peanuts; house papaya sauce.",
          price: 11.75,
        },
        {
          name: "Laab Gai",
          description:
            "Spicy chicken salad with chilli flakes, red onion, spring onion, mint, lime and toasted ground sticky rice.",
          price: 13.0,
        },
        {
          name: "Thai Beef Salad",
          description: "Spicy beef salad with onions, spring onions, cucumber; Thai-style sauce.",
          price: 14.95,
        },
      ],
    },
    {
      title: "Chef Specials",
      subtitle: "(with a side)",
      items: [
        {
          name: "Salmon Panang (or Choo Chee)",
          description: "Salmon fillets with curry sauce on green beans and bell peppers.",
          price: 27.95,
        },
        {
          name: "Crying Tiger Sirloin",
          description: "Thai-marinated sirloin on sizzling vegetables with Thai steak sauce.",
          price: 24.95,
        },
        {
          name: "Duck Tamarind",
          description: "Duck breast on mixed vegetables with homemade tamarind sauce and fried onions.",
          price: 24.95,
        },
        {
          name: "Sea Bass Fillet (pla nung ma nao)",
          description: "Steamed sea bass on steamed cabbage; spicy chilli, Thai herbs and lime dressing.",
          price: 21.0,
        },
      ],
    },
    {
      title: "Stir Fry",
      subtitle: "(served with steamed rice)",
      items: [
        { name: "Cashew Nut Stir Fry", description: "Garlic, onions, bell peppers, carrots, spring onions." },
        { name: "Sweet & Sour Stir Fry", description: "Pineapple, onions, bell peppers, spring onions, tomatoes." },
        {
          name: "Oyster Sauce Stir Fry",
          description: "Garlic, onions, bell peppers, mushrooms, carrots, spring onions.",
        },
        {
          name: "Ginger Stir Fry",
          description: "Fresh ginger with garlic, onions, bell peppers, carrots, mushrooms, spring onions.",
        },
        { name: "Garlic Pepper Stir Fry", description: "Garlic & black pepper with onions and bell peppers." },
        {
          name: "Curry Paste Stir Fry",
          description: "Red curry paste, green beans, bamboo shoots, krachai, green peppercorn, basil.",
        },
        {
          name: "Basil Stir Fry",
          description: "Spicy garlic & fresh chilli; green beans, onions, bell peppers, basil.",
        },
        { name: "Tofu Bean Sprout Stir Fry", description: "Lightly fried tofu with beansprouts; soy & garlic sauce." },
        {
          name: "Pad Shar Stir Fry",
          description: "Mixed vegetables and herbs (basil, kaffir lime leaves, galangal); garlic, chilli, peppercorns.",
        },
      ],
      protein_price_band: "A",
    },
    {
      title: "Curries",
      subtitle: "(served with steamed rice)",
      items: [
        {
          name: "Jungle Curry",
          description:
            "Bamboo shoots, krachai, green beans, broccoli, mushrooms, green peppercorn, sweet basil in a clear spicy broth.",
          color: "bg-emerald-600",
        },
        {
          name: "Panang Curry",
          description: "Coconut milk; bell peppers, green beans, kaffir lime leaves.",
          color: "bg-orange-500",
        },
        {
          name: "Pineapple Curry",
          description: "Coconut milk; pineapple, cherry tomatoes, carrots; sweet basil.",
          color: "bg-yellow-500",
        },
        {
          name: "Red Curry",
          description: "Coconut milk; bamboo shoots, courgettes, bell peppers, sweet basil.",
          color: "bg-red-500",
        },
        {
          name: "Green Curry",
          description: "Coconut milk; bamboo shoots, courgettes, bell peppers, green beans, basil.",
          color: "bg-green-500",
        },
        {
          name: "Massaman Curry",
          description: "Mild; onions, carrots, potatoes; topped with fried onions and cashews.",
          color: "bg-amber-700",
        },
        {
          name: "Yellow Curry",
          description: "Mild; coconut milk with carrots, onions, potatoes, cherry tomatoes; topped with fried onions.",
          color: "bg-yellow-400",
        },
      ],
      protein_price_band: "A",
    },
    {
      title: "Fried Rice & Noodles",
      items: [
        {
          name: "Pad Thai",
          description: "Rice noodles, pad thai sauce, egg, carrots, beansprouts, spring onions, crushed peanuts.",
        },
        {
          name: "Pineapple Fried Rice",
          description: "Egg, onions, carrots, broccoli, pineapple; topped with cashews and spring onions.",
        },
        {
          name: "Thai Style Fried Rice",
          description: "Egg, onion, cabbage, carrots, broccoli; topped with spring onions.",
        },
        {
          name: "Singapore Noodles",
          description:
            "Vermicelli with egg, fresh chilli, garlic, beansprouts, sweetheart cabbage, broccoli, mushroom, carrots, onions, spring onions.",
        },
        {
          name: "Basil Fried Rice",
          description: "Chilli, garlic, egg, onions, green beans, broccoli, carrots, sweet basil.",
        },
        {
          name: "Pad Kee Mow",
          description:
            "Wide rice noodles with chilli, garlic, egg, bell peppers, carrots, mushrooms, krachai, green peppercorn, green beans, sweet basil.",
        },
        {
          name: "Pad Mee Noodles",
          description:
            "Egg noodles with egg, sweetheart cabbage, broccoli, mushrooms, beansprouts, carrots, onion, spring onions.",
        },
        {
          name: "Pad Si Ew Noodle",
          description:
            "Egg noodles with egg, sweetheart cabbage, broccoli, mushrooms, beansprouts, carrots, onion, spring onions.",
        },
      ],
      protein_price_band: "B",
    },
    {
      title: "Sides & Extras",
      items: [
        { name: "Steamed Rice", price: 3.5 },
        { name: "Coconut Rice", price: 3.75 },
        { name: "Sticky Rice", price: 3.95 },
        { name: "Egg Fried Rice", price: 3.75 },
        { name: "Egg Noodles", price: 3.75 },
        { name: "Rice Noodles", price: 3.75 },
        { name: "Chips", price: 3.75 },
        { name: "Salt & Pepper Chips", price: 3.95 },
        { name: "Thai Crackers", price: 3.95 },
        { name: "White Crackers", price: 3.75 },
        { name: "Steamed Veg", price: 3.5 },
        { name: "Sweet & Sour Sauce", price: 2.95 },
      ],
    },
  ],
  protein_price_bands: {
    A: {
      "Mixed Veg": 10.5,
      Tofu: 11.95,
      Pork: 11.5,
      Chicken: 12.5,
      Beef: 13.0,
      "Duck or King Prawn": 14.5,
    },
    B: {
      "Mixed Veg": 13.5,
      Tofu: 14.95,
      Pork: 15.5,
      Chicken: 15.5,
      Beef: 16.0,
      "Duck or King Prawn": 17.5,
    },
  },
}

export type MenuItem = {
  name: string
  description?: string
  price?: number
  alt_option?: string
  prices_by_protein?: Record<string, number>
  color?: string
}

export type MenuSection = {
  title: string
  subtitle?: string
  items: MenuItem[]
  protein_price_band?: "A" | "B"
}
