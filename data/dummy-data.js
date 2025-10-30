import Category from '../models/category';
import Food from '../models/food';

export const CATEGORIES = [
  new Category('c1', 'Breakfast', 'orange', [
    { id: 'c1a', title: 'Hot Breakfasts' },
    { id: 'c1b', title: 'Cold Breakfasts' },
    { id: 'c1c', title: 'Beverages for Breakfast' }
  ]),
  new Category('c2', 'Appetizers / Starters', 'lightgreen', [
    { id: 'c2a', title: 'Soups' },
    { id: 'c2b', title: 'Salads' },
    { id: 'c2c', title: 'Finger Foods / Small Bites' }
  ]),
  new Category('c3', 'Main Courses / Entrees', 'red', [
    { id: 'c3a', title: 'Meat Dishes' },
    { id: 'c3b', title: 'Seafood' },
    { id: 'c3c', title: 'Vegetarian / Vegan' },
    { id: 'c3d', title: 'Pasta & Pizza' },
    { id: 'c3e', title: 'Chef Specials' }
  ]),
  new Category('c4', 'Desserts', 'yellow', [
    { id: 'c4a', title: 'Cakes & Pastries' },
    { id: 'c4b', title: 'Ice Cream & Sorbets' }
  ]),
  new Category('c5', 'Beverages', 'blue', [
    { id: 'c5a', title: 'Hot Drinks' },
    { id: 'c5b', title: 'Cold Drinks' },
    { id: 'c5c', title: 'Alcoholic (if available)' }
  ])
];

export const FOODS = [
 new Food(
    'm1',
    ['c3d'],
    'Margarita Pizza',
    '20$',
    '285 calories for 1 slice',
    'https://uk.ooni.com/cdn/shop/articles/20220211142645-margherita-9920_e41233d5-dcec-461c-b07e-03245f031dfe.jpg?v=1737105431&width=1080',
    ['Tomato sauce', 'Fresh tomatoes', 'Mozzarella', 'Basil']
  ),
  new Food(
    'm2',
    ['c2c'], 
    'French Fries',
    '10$',
    '312 calories for 100g',
    'https://www.recipetineats.com/tachyon/2022/09/Crispy-Fries_8.jpg',
    ['Potatoes', 'Oil', 'Salt']
  ),
  new Food(
    'm3',
    ['c3c'],
    'Vegan Burger',
    '15$',
    '298 calories',
    'https://biancazapatka.com/wp-content/uploads/2021/10/rote-bete-burger.jpg',
    ['Plant-based patty', 'Lettuce', 'Tomato slices', 'Vegan cheese', 'Onion slices', 'Vegan mayo', 'Ketchup']
  ),
  new Food(
    'm4',
    ['c2c','c3a'],
    'Buffalo Wings',
    '12$',
    '88 calories',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNrmlSDaCtaLmgScAYgnlGorS_PDjBcWv_GQ&s',
    ['200g Chicken wings', 'Hot sauce', 'Garlic', 'Butter', 'Salt']
  ),
  new Food(
    'm5',
    ['c4a'],
    'Creme Brulee',
    '8$',
    '423 calories',
    'https://cookingwithfudge.com/wp-content/uploads/2021/03/Lightened-Up-Creme-Brulee-2-scaled.jpg',
    ['Cream', 'Sugar', 'Egg yolks', 'Vanilla extract']
  ),
  new Food(
    'm6',
    ['c1b','c4a'],
    'Pancakes',
    '5$',
    '227 calories',
    'https://www.marthastewart.com/thmb/Vgb9cQSlegZz5fcoSbkkqyHPmHY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/338185-basic-pancakes-09-00b18f8418fd4e52bb2050173d083d04.jpg',
    ['3 tbsp flour', '1 tsp salt', '1 tsp sugar', '2 cups milk', '2 eggs', '2 tbsp butter']
  ),
  new Food(
    'm7',
   ['c1b','c4a'],
    'Croissant',
    '7$',
    '406 calories',
    'https://en.julskitchen.com/wp-content/uploads/sites/2/2013/05/Italian-croissants-15.jpg',
    ['100g flour', '2 eggs', '200ml milk', 'Butter for cooking', 'Sugar or fillings']
  ),
  new Food(
    'm8',
    ['c1b'], 
    'Smoothie Bowl',
    '10$',
    '284 calories',
    'https://images.immediate.co.uk/production/volatile/sites/30/2022/12/Smoothie-bowl-16df176.jpg',
    ['Strawberries', 'Tomatoes', 'Cucumber', 'Salt', 'Salad dressing', 'Olive oil']
  )
];
