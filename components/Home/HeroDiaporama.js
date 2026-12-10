import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from "framer-motion"
import Link from "next/link"

function HeroDiaporama() {
  const plants = [
    {
      id: 0,
      plantId: '1',
      src: "/images/plant_cut_3.png",
      style: 'w-60 absolute -top-10 left-14 z-40 pointer-events-none',
      title: "Susie",
      type: "Peace lily",
      price: "$9.99"
    },
    {
      id: 1,
      plantId: '2',
      src: "/images/plant_cut_4.png",
      style: 'w-[470px] absolute -top-20 -left-20 z-40 pointer-events-none',
      title: "Pippa",
      type: "Snake plant",
      price: "$12.99"
    },
    {
      id: 2,
      plantId: '3',
      src: "/images/plant_cut_1.png",
      style: 'w-64 absolute top-36 left-16 z-40 pointer-events-none',
      title: "Lyla",
      type: "Succulent",
      price: "$7.99"
    }
  ]

  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === plants.length - 1 ? 0 : prev + 1))
    }, 5000)
    return () => clearInterval(timer)
  }, [paused, plants.length])

  function nextButton() {
    setCurrent((prev) => (prev === plants.length - 1 ? 0 : prev + 1))
  }

  function previousButton() {
    setCurrent((prev) => (prev === 0 ? plants.length - 1 : prev - 1))
  }

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className='relative w-[600px] h-[600px] bg-white rounded-full z-20 mr-50 seconde:block hidden shadow-2xl'
    >
      <motion.button
        suppressHydrationWarning
        whileHover={{ scale: 1.1, x: 3 }}
        whileTap={{ scale: 0.92 }}
        onClick={nextButton}
        aria-label="Next plant"
        className='cursor-pointer w-20 h-20 flex items-center justify-center rounded-full hover:bg-stone-100/80 transition-colors absolute right-2 top-[260px] z-30'
      >
        <img className='w-12' src="/icons/arrow-icon.svg" alt="Next" />
      </motion.button>

      <motion.button
        suppressHydrationWarning
        whileHover={{ scale: 1.1, x: -3 }}
        whileTap={{ scale: 0.92 }}
        onClick={previousButton}
        aria-label="Previous plant"
        className='cursor-pointer w-20 h-20 flex items-center justify-center rounded-full hover:bg-stone-100/80 transition-colors absolute left-2 top-[260px] rotate-180 z-30'
      >
        <img className='w-12' src="/icons/arrow-icon.svg" alt="Previous" />
      </motion.button>

      <div className='absolute w-[500px] h-[500px] bg-white opacity-30 rounded-full -top-2 -right-3 pointer-events-none'></div>
      <div className='absolute w-[530px] h-[530px] bg-white opacity-30 rounded-full -bottom-3 -left-5 pointer-events-none'></div>

      <AnimatePresence mode="wait">
        <motion.img
          key={plants[current].id}
          initial={{ opacity: 0, x: -80, scale: 0.85 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 80, scale: 0.85 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className={plants[current].style}
          src={plants[current].src}
          alt={plants[current].title}
        />
      </AnimatePresence>

      <span className='w-36 h-10 bg-[#00000080] absolute top-[430px] left-[120px] blur-xl z-30 pointer-events-none'></span>

      <div className='absolute right-24 top-[195px] text-black w-52'>
        <AnimatePresence mode="wait">
          <motion.div
            key={plants[current].id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <p className='text-sm uppercase tracking-widest text-[#7D916C] mb-1'>{plants[current].type}</p>
            <h1 className='text-5xl mb-1'>{plants[current].title}</h1>
            <p className='text-2xl text-[#58674c] font-semibold tabular-nums mb-8'>{plants[current].price}</p>
          </motion.div>
        </AnimatePresence>

        <Link href={{ pathname: '/plants/[id]', query: { id: plants[current].plantId } }}>
          <button
            suppressHydrationWarning
            className="transition-all duration-200 hover:bg-[#657457] active:scale-95 bg-[#7D916C] text-white py-3 px-6 rounded-full text-[18px] shadow-sm hover:shadow cursor-pointer whitespace-nowrap"
          >
            View details
          </button>
        </Link>

        <div className='flex items-center gap-2 mt-6'>
          {plants.map((plant, idx) => (
            <button
              key={plant.id}
              suppressHydrationWarning
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Show ${plant.title}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                current === idx ? 'w-8 bg-[#7D916C]' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default HeroDiaporama