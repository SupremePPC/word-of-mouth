import type { LucideIcon } from 'lucide-react';
import {
  Egg,
  BeefIcon as Burger,
  Salad,
  Utensils,
  CakeSlice,
  Coffee,
  Wine,
  Beer,
  Martini,
  UtensilsCrossed,
  Baby,
} from 'lucide-react';

export interface MenuItem {
  name: string;
  description?: string;
  price: string;
  tags?: string[];
  image?: string;
  mostOrdered?: boolean;
}

export interface MenuSection {
  title: string;
  icon: LucideIcon;
  items: MenuItem[];
}

export const menu: MenuSection[] = [
  {
    title: 'Brunch',
    icon: Egg,
    items: [
      {
        name: 'Smashed Avo',
        description:
          'Poached eggs, sourdough toast, buckwheat, smashed avo, crumbled feta, beetroot hummus, harissa oil',
        price: '12.00',
        tags: ['V'],
        image: '/menu/smashed-avo.avif',
        mostOrdered: true,
      },
      {
        name: 'Harissa Chicken Bowl',
        description: 'Harissa chicken thigh, hummus, roasted veg, salsa verde',
        price: '13.00',
        tags: ['GC'],
        image: '/menu/harissa-chicken-bowl.avif',
        mostOrdered: true,
      },
      {
        name: 'Any Eggs on Toast',
        description:
          '2 eggs cooked your way, sourdough toast. + Any 2 brunch sides €3',
        price: '7.00',
        tags: ['V'],
        image: '/menu/any-eggies-on-toast.avif',
        mostOrdered: true,
      },
      {
        name: 'Açaí Bowl',
        description:
          'Amazonian açaí, banana, almond butter, granola, seasonal fruits',
        price: '12.00',
        tags: ['VG', 'GC'],
        image: '/menu/acai-bowl.avif',
      },
      {
        name: 'WOM Eggs Royale',
        description:
          'Scrambled eggs, hollandaise, smoked salmon, sourdough toast, spinach, chives, confit cherry tomatoes',
        price: '14.00',
        image: '/menu/wom-eggs-royale.avif',
      },
      {
        name: 'Nesting Eggs Benedict',
        description:
          'Crispy potato flatbread, hollandaise, grilled bacon, muhammara, smashed avocado',
        price: '14.00',
      },
      {
        name: 'Magic Mushrooms',
        description:
          'Garlic mushrooms, smashed avo, sourdough toast, spinach, confit cherry tomatoes',
        price: '13.00',
        tags: ['VG'],
        image: '/menu/magic-mushrooms.avif',
      },
      {
        name: 'Corn Fritters',
        description:
          '2x house zucchini & corn fritters, poached egg, smashed avo, salsa verde',
        price: '12.00',
        tags: ['VG'],
        image: '/menu/fritter-stack.avif',
      },
      {
        name: 'Badass Mother Clucker',
        description:
          'Savory waffle, fried chicken, maple syrup, sunny-side up egg, bacon chili jam & chives',
        price: '12.00',
        image: '/menu/waffle-tower.avif',
      },
      {
        name: 'Shakshuka Brunch',
        description: 'Eggs, feta, shakshuka, dill, harissa oil toast',
        price: '11.00',
        tags: ['V'],
      },
      {
        name: 'OMG',
        description:
          '150g flank steak, sourdough toast, crispy potato, chipotle lime hollandaise, salsa verde, sunny-side eggs',
        price: '19.00',
      },
    ],
  },
  {
    title: 'Mains',
    icon: Burger,
    items: [
      {
        name: 'WOM Smash Burger',
        description:
          'Double chicken & brisket patties, house sauce, cheese, onions, pickles, lettuce, truffle tallow fries',
        price: '15.00',
        image: '/menu/wom-smash-burger-2.avif',
      },
      {
        name: 'Pulled Beef Burger',
        description:
          'Pulled brisket, sunny-side egg, cheddar, bacon, crispy onions, chipotle fries',
        price: '15.00',
        image: '/menu/pulled-beef-burger.avif',
      },
      {
        name: 'Falafel Burger',
        description:
          '2x falafel patties, chimichurri, kale, spinach, pickled onions, chipotle fries',
        price: '14.00',
        tags: ['VG'],
        image: '/menu/falafel-burger.avif',
      },
      {
        name: "Fish 'n' Chips",
        description:
          'Beer battered local meagre, mushy peas, tartare sauce, truffle tallow fries',
        price: '18.00',
      },
      {
        name: 'Slow Roasted Pork Belly',
        description: 'Pork belly, carrot purée, potato chunks',
        price: '15.00',
      },
      {
        name: 'Beef Tagliata',
        description:
          '150g flank steak, smashed avo, rocket, padano, chives, sunny-side egg, sourdough',
        price: '19.00',
        tags: ['GC'],
      },
      {
        name: 'Wild Sea Bass',
        description:
          'Sea bass, buckwheat, potato chunks, muhammara, broccoli, confit cherry tomatoes',
        price: '19.00',
        tags: ['GC'],
      },
      {
        name: 'Harissa Chicken',
        description:
          'Chicken thigh, muhammara, grilled brussels sprouts, red peppers, salsa verde, harissa oil',
        price: '15.00',
        tags: ['GC'],
      },
    ],
  },
  {
    title: 'Salads',
    icon: Salad,
    items: [
      {
        name: 'Halloumi Salad',
        description:
          'Grilled halloumi, mixed leaves, pickled cabbage, beetroot hummus, turmeric tahini sauce, confit cherry tomatoes',
        price: '12.00',
        tags: ['V'],
        image: '/menu/halloumi-salad.avif',
      },
      {
        name: 'Beet Falafel Salad',
        description:
          'Beet falafel, hummus, pickled cabbage, kale, tahini, salsa verde',
        price: '12.00',
        tags: ['VG', 'GC'],
      },
      {
        name: 'Pulled Pork Bowl',
        description:
          'Pulled pork, apple slaw, pickled veg, confit cherry tomatoes, balsamic sesame oil',
        price: '14.00',
      },
    ],
  },
  {
    title: 'Sharing',
    icon: UtensilsCrossed,
    items: [
      {
        name: 'Harissa Hot Wings',
        description: 'Spicy chicken wings, harissa honey sauce, aioli',
        price: '10.00',
        tags: ['GC'],
      },
      {
        name: 'Calamari Fritti',
        description: 'Crispy calamari, tartare sauce, lemon',
        price: '13.00',
        tags: ['GC'],
      },
      {
        name: 'Mushroom Poppers',
        description: 'Red pepper & mushroom balls, lemon zest aioli',
        price: '8.00',
        tags: ['GC', 'VG'],
      },
      {
        name: 'Falafel Waffle Bites',
        description: 'Crispy falafel & waffles, harissa mayo',
        price: '6.00',
        tags: ['GC', 'VG'],
      },
      {
        name: 'Beef Sliders',
        description: '2x mini sliders, American cheese, chipotle mayo',
        price: '12.50',
      },
      {
        name: 'Chicken Taco',
        description:
          'BBQ pulled chicken, pickled red cabbage, slaw, chipotle mayo, soft taco',
        price: '13.00',
      },
      {
        name: 'Fried Chicken Bites',
        description: 'House-battered, chipotle mayo',
        price: '10.00',
      },
      { name: 'Pork Belly Bites', description: 'House butter', price: '10.00' },
    ],
  },
  {
    title: 'Sides',
    icon: Utensils,
    items: [
      { name: 'Grilled Bacon', price: '2.50' },
      { name: 'Smashed Avocado', price: '2.50' },
      { name: 'Salmon', price: '4.00' },
      { name: 'Sourdough Toast', price: '1.50' },
      { name: 'Beetroot Hummus', price: '2.00' },
      { name: 'Halloumi', price: '3.00' },
      { name: 'Hollandaise', price: '2.50' },
      { name: 'Veggie Fritter (x2)', price: '3.50' },
      { name: 'Feta', price: '2.50' },
      { name: 'Mushrooms', price: '1.50' },
      { name: 'Confit Cherry Tomatoes', price: '2.00' },
      { name: 'Triple Cooked Tallow Fries', price: '4.00', tags: ['GC'] },
      { name: 'Stealth Fries', price: '4.00', tags: ['VG', 'GC'] },
      { name: 'Garlic MangeTout', price: '5.00', tags: ['VG', 'GC'] },
    ],
  },
  {
    title: 'Desserts',
    icon: CakeSlice,
    items: [
      { name: 'Homemade Brownie', price: '6.00' },
      { name: 'Banana Bread', price: '4.00' },
      { name: 'NZ Carrot Cake', price: '5.00' },
      {
        name: 'French Toast Spectacular',
        description:
          'Brioche loaf, cinnamon cream cheese, berry compote, Nutella whipped cream, chocolate ganache, smashed honeycomb',
        price: '9.00',
        tags: ['V'],
      },
      {
        name: 'Madonna Crumpet',
        description:
          'Honeycomb ice cream, Nutella, pavlova, lemon curd, maple syrup, berry compote',
        price: '10.00',
      },
      {
        name: 'Banana Pancakes',
        description:
          'Banana pancakes, vegan ganache, berry compote, cinnamon, walnuts',
        price: '9.00',
        tags: ['GC', 'VG'],
      },
    ],
  },
  {
    title: 'Kids',
    icon: Baby,
    items: [
      { name: 'Nutella Pancakes & Fries', price: '6.00', tags: ['GC'] },
      { name: 'Chicken Nuggets & Fries', price: '6.00' },
    ],
  },
  {
    title: 'Coffee',
    icon: Coffee,
    items: [
      { name: 'Cappuccino', price: '3.20', image: '/menu/cappuccino.avif' },
      { name: 'Flat White', price: '3.20', image: '/menu/flat-white.avif' },
      { name: 'Café Latte', price: '3.20', image: '/menu/cafe-latte.avif' },
      { name: 'Café Mocha', price: '3.50', image: '/menu/cafe-mocha.avif' },
      { name: 'Matcha Latte', price: '3.50', image: '/menu/matcha-latte.avif' },
      {
        name: 'Hot Chocolate',
        price: '3.50',
        image: '/menu/hot-chocolate.avif',
      },
      { name: 'Espresso (single/double)', price: '2.00 / 2.50' },
      { name: 'Americano', price: '2.50' },
      { name: 'Chai Latte', price: '3.50' },
    ],
  },
  {
    title: 'Drinks',
    icon: Beer,
    items: [
      {
        name: 'Coca Cola, 250ml',
        price: '2.50',
        image: '/menu/coca-cola.avif',
      },
      {
        name: 'Coca Cola Zero, 250ml',
        price: '2.50',
        image: '/menu/coca-cola-zero.avif',
      },
      { name: 'Sprite, 250ml', price: '2.50', image: '/menu/sprite.avif' },
      { name: 'Kinnie, 250ml', price: '2.50', image: '/menu/kinnie.avif' },
      {
        name: 'Still Water, 250ml',
        price: '2.50',
        image: '/menu/still-water.avif',
      },
      { name: 'Fresh Orange Juice', price: '3.90' },
      { name: 'Spicy Ginger Beer', price: '2.80' },
      {
        name: 'Mango Jerry Smoothie',
        description: 'Mango, banana, natural yogurt',
        price: '4.50',
        image: '/menu/mango-jerry-smoothie.avif',
      },
      {
        name: 'The Strawberryhill Gang Smoothie',
        description: 'Strawberry, banana, apple, natural yogurt',
        price: '4.50',
        image: '/menu/strawberry-hill-gang-smoothie.avif',
      },
      {
        name: 'Raspberry Beet Smoothie',
        description:
          'Raspberry, blueberry, strawberry, banana, apple, natural yogurt',
        price: '4.50',
        image: '/menu/raspberry-berry-smoothie.avif',
      },
      {
        name: 'Peanut Butter Protein Smoothie',
        description: 'Banana, peanut butter, milk, yogurt & whey protein',
        price: '5.00',
        image: '/menu/peanut-butter-protein-smoothie.avif',
      },
    ],
  },
  {
    title: 'Wine',
    icon: Wine,
    items: [
      { name: 'Prosecco Zardetto', price: '5.50 / 24.00' },
      { name: 'Sauvignon Blanc Palatino (Malta)', price: '4.50 / 18.50' },
      { name: 'Palatino Rosé (Syrah) (Malta)', price: '4.50 / 18.50' },
      { name: 'Merlot Palatino (Malta)', price: '4.50 / 18.50' },
    ],
  },
  {
    title: 'Cocktails',
    icon: Martini,
    items: [
      {
        name: 'Espresso Martini',
        description: 'Absolut Vodka, Mr Black cold brew liqueur, espresso',
        price: '8.80',
      },
      {
        name: 'WOM Spritz',
        description:
          'Aperol, Hotel Starlino Arancione, mango, orange & Prosecco',
        price: '8.80',
      },
      {
        name: 'Peanut Butter Old Fashioned',
        description: 'Maker’s Mark, peanut butter syrup & aromatic bitters',
        price: '8.80',
      },
      {
        name: 'Mimosa',
        description: 'Prosecco Zardetto, orange juice, Grand Marnier',
        price: '6.50',
      },
    ],
  },
];
