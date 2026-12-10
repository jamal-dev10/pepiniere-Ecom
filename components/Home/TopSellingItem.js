import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

function TopSellingItem({ title, subTitle, price, src, description = "...", id }) {
  const formattedPrice = Number.isFinite(Number(price)) ? `$${Number(price).toFixed(2)}` : `${price}$`

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className='text-black p-5 md:w-[350px] w-[240px] h-full flex flex-col justify-between bg-white rounded-lg border border-stone-200/80 hover:border-[#7D916C]/50 hover:shadow-md transition-all duration-200'
    >
      <div>
        <div className='w-full aspect-square flex items-center justify-center bg-stone-50 rounded-md mb-5 overflow-hidden p-4'>
          <img src={src} alt={title} className='w-full h-full object-contain' />
        </div>
        <h1 className='second:text-4xl text-3xl -mb-1'>{title}</h1>
        <span className='block text-xl text-[#7D916C] mb-4'>{subTitle}</span>
        <p className='mb-8 text-[#737373] md:block hidden text-sm leading-relaxed line-clamp-3'>{description}</p>
      </div>

      <Link href={{ pathname: '/plants/[id]', query: { id: id } }}>
        <button
          suppressHydrationWarning
          className='mt-auto w-full flex items-center justify-between px-5 py-3 rounded-md bg-[#7D916C] hover:bg-[#657457] active:scale-[0.98] text-white transition-all duration-200 shadow-sm hover:shadow group cursor-pointer'
        >
          <span className='text-[16px] font-normal tracking-wide whitespace-nowrap'>Buy now</span>
          <span className='pl-4 border-l border-white/30 font-semibold tabular-nums text-[17px] whitespace-nowrap'>
            {formattedPrice}
          </span>
        </button>
      </Link>
    </motion.div>
  )
}

export default TopSellingItem