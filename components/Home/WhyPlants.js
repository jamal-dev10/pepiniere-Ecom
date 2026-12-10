import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const BENEFITS = [
  {
    id: 'air',
    label: 'Air Quality',
    stat: 'Up to 87% fewer indoor toxins',
    text: 'Indoor greenery naturally filters airborne VOCs and replenishes fresh oxygen, turning living rooms and workspaces into calmer, cleaner environments.',
  },
  {
    id: 'focus',
    label: 'Focus & Mood',
    stat: '15% higher concentration',
    text: 'Studies show time spent near natural greenery lowers mental fatigue, restores attention span, and boosts creative problem-solving throughout the day.',
  },
  {
    id: 'stress',
    label: 'Calm & Recovery',
    stat: 'Lower resting stress',
    text: 'Caring for living plants encourages mindful daily rhythms, softens harsh room acoustics, and creates an inviting organic focal point at home.',
  },
]

function WhyPlants() {
  const [activeId, setActiveId] = useState('air')
  const active = BENEFITS.find((b) => b.id === activeId) || BENEFITS[0]

  return (
    <section id="why-plants" className='bg-[#6B7165] md:px-56 px-5 pb-20 relative overflow-hidden'>
      <img src="/images/plant_svg.svg" className='absolute -right-60 -bottom-60 w-1/2 opacity-20 hidden md:block pointer-events-none' alt="" />

      <h1 className='text-3xl pt-16 mb-12 md:pl-28'>Why you should have a plant at home ?</h1>

      <div className='flex flex-col md:flex-row md:gap-12 gap-10 md:justify-around md:items-center'>
        <motion.div
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.25 }}
          className='relative w-72 h-72 rounded-full shrink-0'
        >
          <div className='absolute w-64 h-64 bg-black opacity-10 rounded-full -top-2 -right-2'></div>
          <div className='absolute w-64 h-64 bg-black opacity-10 rounded-full -bottom-2 -left-2'></div>
          <img
            className='absolute top-0 left-0 w-72 h-72 object-cover rounded-full shadow-lg'
            src="https://res.cloudinary.com/patch-gardens/image/upload/c_fill,f_auto,h_840,q_auto:good,w_840/v1563876772/products/snake-plant-dda326.jpg"
            alt="Indoor snake plant"
          />
        </motion.div>

        <div className='md:w-1/2 z-10'>
          <div className='flex flex-wrap gap-2 mb-6'>
            {BENEFITS.map((benefit) => (
              <button
                key={benefit.id}
                suppressHydrationWarning
                type="button"
                onClick={() => setActiveId(benefit.id)}
                className={`px-4 py-2 rounded-md text-sm transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  activeId === benefit.id
                    ? 'bg-white text-[#4E5D42] font-normal shadow-sm'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                {benefit.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              <p className='text-sm uppercase tracking-wider text-stone-200 mb-2'>{active.stat}</p>
              <p className='text-[18px] md:leading-9 text-gray-100 font-serif'>
                {active.text}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default WhyPlants