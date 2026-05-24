


import { useRef } from 'react'

// Replace these with your actual imports
import drink1 from '../Images/D1.png'
import drink2 from '../Images/D2.png'
import drink3 from '../Images/D3.png'
import drink4 from '../Images/D4.png'
import drink5 from '../Images/D5.png'
import drink6 from '../Images/D6.png'
import drinkBanner from '../Images/D7.png'

import FD1 from '../Images/F1.png'
import FD2 from '../Images/F2.png'
import FD3 from '../Images/F3.png'
import FD4 from '../Images/F4.png'
import FD6 from '../Images/F6.png'
import FD7 from '../Images/F7.png'
import FD8 from '../Images/F8.png'
import FD9 from '../Images/F9.png'
import FD10 from '../Images/F10.png'
import FD11 from '../Images/F11.png'
import FD12 from '../Images/F12.png'
import FD13 from '../Images/F13.png'
import FD14 from '../Images/F14.png'
import FD15 from '../Images/F15.png'

import foodBanner from '../Images/FrFvr.png'

import I1 from '../Images/I1.png'
import I2 from '../Images/I2.png'
import I3 from '../Images/I3.png'
import I4 from '../Images/I4.png'
import I5 from '../Images/I5.png'
import iceBanner from '../Images/I6.png'



import foodI from '../Images/foodIcon.png'
import drink from '../Images/drinkIcon.png'
import ice from '../Images/IceCIcon.png'

const menuData = { 
  FOOD: {
    id: 'food',
    icon: foodI,
    tagline: 'Eat what you love, love what you eat because food should always make you happy.',
    banner: foodBanner,
    bgDark: true,
    items: [
      { name: 'SOLO',price: '(Choose one flavor)' , image: FD1 },
      { name: 'Barkada Mix Fries',price: '(Choose three flavor)' , image: FD2 },
      { name: 'DUO',price: '(Choose two flavor)' , image: FD3 },
      { name: 'Cheesy Barkada Fries',price: '(With cheese sauce)' , image: FD4 },
      { name: 'Leche Flan',price: '' , image: FD6 },
      { name: 'Burger',price: '' , image: FD8 },
      { name: 'Chicken',price: 'Burger' , image: FD7 },
      { name: 'Sandwich',price: '' , image: FD9 },
      { name: 'Ultimate',price: 'Cheesy Dog' , image: FD10 },
      { name: 'Butter ',price: 'Croissant' , image: FD11 },
      { name: 'cupcakes',price: '' , image: FD12 },
      { name: 'Cheesy ',price: 'Lasagna' , image: FD13 },
      { name: 'Cream Cheese',price: 'Cake' , image: FD14 },
      { name: 'Ramen',price: '' , image: FD15 },
      
    
       
    ],
  },
  DRINKS: {
    id: 'drinks',
    icon: drink,
    tagline: 'Good vibes, great company, and the perfect drink to match every moment.',
  banner: drinkBanner,
    bgDark: false,
    items: [
      { name: 'Passion Fruit', price: 'Lemonade' ,image: drink1 },
      { name: 'Green Apple',  price: 'Lemonade' , image: drink2 },
      { name: 'Classic',  price: 'Lemonade' , image: drink3 },
      { name: 'Yacult', price: 'Lemonade' , image: drink4 },
      { name: 'Strawberry',  price: 'Lemonade' , image: drink5 },
      { name: 'KIWI',  price: 'Lemonade' , image: drink6 },
      
    ],
  },
  'ICE CREAM': {
    id: 'icecream',
    icon: ice,
    tagline: 'Your daily dose of Scoop Bar happiness, Milk tea makes everything better.',
       banner: iceBanner,
    bgDark: false,
    items: [
      { name: 'Cookie Ice Cream',  image: I1 },
      { name: 'Ube Chocolate',  image: I2 },
      { name: 'Choco Fudge', image: I3 },
      { name: 'Vanilla Caramel', image: I4 },
      { name: 'Strawberry',  image: I5 },
      
    ],
  },
}

import bgm from '../Images/bgm2.png'
function CategorySection({ label, data }) {
  return (
    <section id={data.id} className="w-full border-5">
      {/* Section Header */}
      <div className="relative py-12 px-6 text-center border-b border-gray-100 absolute inset-0 bg-white/60 "
        style={{
    backgroundImage: `url(${bgm})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
  }}
  > 
    
        <img
  src={data.icon}
  alt={label}
  className="w-16 h-16 object-contain mx-auto mb-3 "
/>
        <h2 className="text-2xl font-black tracking-widest text-black mb-3 ">{label}</h2>
        <p className="text-black text-sm max-w-md mx-auto ">{data.tagline}</p>
      </div>

      {/* Items Grid */}
      <div className="bg-scoop-dark py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 ">
          {/* Banner card */}
          <div className="col-span-1 row-span-2 rounded-2xl overflow-hidden ">
            <img
              src={data.banner}
              alt={label + ' banner'}
              className="w-full h-full object-cover rounded-2xl "
            />
          </div>

          {/* Item cards */}
          {data.items.map((item, i) => (
            <div
              key={i}
              className=" bg-gray-300 rounded-2xl overflow-hidden flex items-center gap-3 p-3 hover:scale-105 transition-transform duration-300 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-16 h-16 rounded-xl object-cover flex-shrink-0 "
              />
              <div>
                <p className="font-bold text-scoop-dark text-xl leading-tight">{item.name}</p>
                <p className="text-scoop-dark text-ms font-semibold mt-1">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Menu() {
  const categories = Object.keys(menuData)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="pt-16 min-h-screen ">
      {/* Sticky Category Nav */}
      <div className="sticky top-16 z-40 bg-gray-200  px-6 py-3 flex gap-6 ">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => scrollTo(menuData[cat].id)}
            className="text-sm font-bold text-scoop-dark hover:text-scoop-red transition-colors duration-200 tracking-wide"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Category Sections */}
      {categories.map((cat) => (
        <CategorySection key={cat} label={cat} data={menuData[cat]} />
      ))}

      <p className="text-center text-gray-400 text-xs py-8">
        * Prices may vary. Visit us for our full menu and seasonal specials.
      </p>
    </div>
  )
}