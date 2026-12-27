// ALL RECIPES. To add one: copy a { ... } block, paste it, and give it a new "id".
const RECIPES = [
  {
    "id": "rainbow-veggie-grain-bowls",
    "name": "Rainbow Veggie Grain Bowls",
    "meal": "Lunch",
    "diet": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "prep": 15,
    "cook": 15,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 cup quinoa",
      "2 cups water",
      "1 can chickpeas, drained",
      "2 carrots, ribboned",
      "1 avocado, sliced",
      "2 cups greens",
      "3 tbsp tahini",
      "1 lemon"
    ],
    "steps": [
      "Rinse quinoa, then simmer covered in the water for 15 minutes.",
      "Whisk tahini with lemon juice, a pinch of salt and water until pourable.",
      "Divide quinoa, chickpeas and vegetables among bowls.",
      "Drizzle with dressing and serve."
    ],
    "storage": "Refrigerate parts separately for up to 4 days. Slice avocado fresh."
  },
  {
    "id": "fluffy-lemon-pancakes",
    "name": "Fluffy Lemon Pancakes",
    "meal": "Breakfast",
    "diet": [
      "Vegetarian"
    ],
    "prep": 10,
    "cook": 15,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 1/2 cups flour",
      "2 tsp baking powder",
      "1 tbsp sugar",
      "1/4 tsp salt",
      "1 egg",
      "1 1/4 cups milk",
      "2 tbsp melted butter",
      "Zest of 1 lemon"
    ],
    "steps": [
      "Whisk the dry ingredients.",
      "Add egg, milk, butter and zest",
      " stir until just combined.",
      "Cook 1/4 cup portions on a greased skillet over medium heat until bubbles form.",
      "Flip and cook until golden and set."
    ],
    "storage": "Freeze cooled pancakes for up to 2 months."
  },
  {
    "id": "lemon-herb-pasta",
    "name": "Lemon Herb Pasta",
    "meal": "Dinner",
    "diet": [
      "Vegetarian",
      "Vegan"
    ],
    "prep": 5,
    "cook": 20,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "12 oz dried egg-free pasta",
      "3 tbsp olive oil",
      "2 garlic cloves",
      "1 pint cherry tomatoes",
      "1 lemon",
      "1 cup basil",
      "Salt and pepper"
    ],
    "steps": [
      "Boil pasta in salted water",
      " reserve 1 cup cooking water.",
      "Warm oil, garlic and tomatoes until the tomatoes burst.",
      "Toss in pasta, lemon zest, juice and a splash of pasta water.",
      "Fold in basil and season."
    ],
    "storage": "Keeps 3 days chilled. Loosen with water when reheating."
  },
  {
    "id": "crispy-egg-toast",
    "name": "Crispy Egg Toast",
    "meal": "Breakfast",
    "diet": [
      "Vegetarian"
    ],
    "prep": 5,
    "cook": 8,
    "servings": 2,
    "image": "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "2 thick slices bread",
      "2 eggs",
      "1 tbsp olive oil",
      "1 avocado",
      "Chili flakes",
      "Lemon wedge"
    ],
    "steps": [
      "Toast the bread.",
      "Fry eggs in oil until the edges crisp and whites set.",
      "Mash avocado with lemon and salt.",
      "Spread on toast, top with egg and chili."
    ],
    "storage": "Best eaten right away."
  },
  {
    "id": "summer-market-salad",
    "name": "Summer Market Salad",
    "meal": "Lunch",
    "diet": [
      "Vegetarian",
      "Gluten-Free"
    ],
    "prep": 20,
    "cook": 0,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "6 cups mixed greens",
      "2 cups tomatoes",
      "1 cucumber",
      "1/2 cup feta",
      "3 tbsp olive oil",
      "1 tbsp lemon juice"
    ],
    "steps": [
      "Chop the tomatoes and cucumber.",
      "Whisk oil, lemon and salt.",
      "Toss greens and vegetables with dressing.",
      "Top with feta."
    ],
    "storage": "Store undressed for up to 2 days."
  },
  {
    "id": "golden-vegetable-soup",
    "name": "Golden Vegetable Soup",
    "meal": "Dinner",
    "diet": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "prep": 15,
    "cook": 30,
    "servings": 6,
    "image": "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 onion",
      "3 carrots",
      "2 celery stalks",
      "2 potatoes",
      "6 cups gluten-free vegetable broth",
      "1 tsp turmeric",
      "2 tbsp olive oil"
    ],
    "steps": [
      "Cook onion, carrots and celery in oil for 8 minutes.",
      "Add turmeric and stir for 1 minute.",
      "Add potatoes and broth",
      " simmer 20 minutes until tender.",
      "Season and serve."
    ],
    "storage": "Refrigerate 4 days or freeze 3 months."
  },
  {
    "id": "creamy-tomato-soup",
    "name": "Creamy Tomato Soup",
    "meal": "Lunch",
    "diet": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "prep": 5,
    "cook": 25,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 onion",
      "2 garlic cloves",
      "2 tbsp olive oil",
      "1 can (28 oz) tomatoes",
      "2 cups gluten-free vegetable broth",
      "1/2 cup coconut milk"
    ],
    "steps": [
      "Soften onion and garlic in oil.",
      "Add tomatoes and broth",
      " simmer 20 minutes.",
      "Blend carefully until smooth.",
      "Stir in coconut milk and season."
    ],
    "storage": "Freezes well for 3 months."
  },
  {
    "id": "berry-celebration-cake",
    "name": "Berry Celebration Cake",
    "meal": "Desserts",
    "diet": [
      "Vegetarian"
    ],
    "prep": 20,
    "cook": 35,
    "servings": 8,
    "image": "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 3/4 cups flour",
      "2 tsp baking powder",
      "1/2 tsp salt",
      "3/4 cup sugar",
      "1/2 cup soft butter",
      "2 eggs",
      "3/4 cup milk",
      "2 cups berries"
    ],
    "steps": [
      "Heat oven to 350°F / 175°C and grease an 8-inch pan.",
      "Cream butter and sugar",
      " beat in eggs.",
      "Fold in flour, baking powder and salt, alternating with milk.",
      "Pour into pan, add half the berries and bake about 35 minutes, until a skewer comes out clean.",
      "Cool and top with remaining berries."
    ],
    "storage": "Cover and keep 2 days at room temperature."
  },
  {
    "id": "cinnamon-french-toast",
    "name": "Cinnamon French Toast",
    "meal": "Breakfast",
    "diet": [
      "Vegetarian"
    ],
    "prep": 10,
    "cook": 10,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "8 slices day-old bread",
      "3 eggs",
      "3/4 cup milk",
      "1 tsp cinnamon",
      "1 tsp vanilla",
      "2 tbsp butter"
    ],
    "steps": [
      "Whisk eggs, milk, cinnamon and vanilla.",
      "Dip bread on both sides.",
      "Cook in butter over medium heat until golden and cooked through."
    ],
    "storage": "Freeze for 1 month and reheat in a toaster."
  },
  {
    "id": "strawberry-banana-smoothie",
    "name": "Strawberry Banana Smoothie",
    "meal": "Drinks",
    "diet": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "prep": 5,
    "cook": 0,
    "servings": 2,
    "image": "https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "2 cups frozen strawberries",
      "1 banana",
      "1 1/2 cups almond milk",
      "1 tbsp chia seeds"
    ],
    "steps": [
      "Add everything to a blender.",
      "Blend until smooth, adding milk if thick."
    ],
    "storage": "Drink fresh, or freeze in ice pop molds."
  },
  {
    "id": "citrus-mint-cooler",
    "name": "Citrus Mint Cooler",
    "meal": "Drinks",
    "diet": [
      "Vegetarian",
      "Vegan",
      "Gluten-Free"
    ],
    "prep": 10,
    "cook": 0,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "2 oranges",
      "2 lemons",
      "1/4 cup maple syrup",
      "1 handful mint",
      "3 cups sparkling water",
      "Ice"
    ],
    "steps": [
      "Juice the citrus.",
      "Muddle mint with maple syrup.",
      "Stir in juice, add ice and top with sparkling water."
    ],
    "storage": "Keep the juice base chilled for 2 days."
  },
  {
    "id": "garden-veggie-pizza",
    "name": "Garden Veggie Pizza",
    "meal": "Dinner",
    "diet": [
      "Vegetarian"
    ],
    "prep": 15,
    "cook": 14,
    "servings": 4,
    "image": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1200&q=80",
    "ingredients": [
      "1 lb pizza dough",
      "1/2 cup tomato sauce",
      "8 oz mozzarella",
      "1 bell pepper",
      "1/2 red onion",
      "Basil"
    ],
    "steps": [
      "Heat oven to 475°F / 245°C with a sheet pan inside.",
      "Stretch dough on parchment.",
      "Add sauce, cheese and vegetables.",
      "Bake 12 to 14 minutes, then top with basil."
    ],
    "storage": "Chill leftovers up to 3 days; reheat in a skillet."
  }
];
