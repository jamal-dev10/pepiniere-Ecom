import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

function InfoDrop({ titleInfo, descriptionInfo }) {
  const [opened, setOpened] = useState(false)

  return (
    <div className={`my-2 w-full text-black rounded-md border transition-colors ${opened ? 'bg-stone-50 border-[#7D916C]/40' : 'bg-stone-50/70 border-stone-200 hover:bg-stone-100'}`}>
      <button
        suppressHydrationWarning
        type="button"
        aria-expanded={opened}
        onClick={() => setOpened(!opened)}
        className='w-full flex items-center justify-between cursor-pointer px-4 py-3 text-left text-xl seconde:text-2xl'
      >
        <h1>{titleInfo}</h1>
        <motion.img
          animate={{ rotate: opened ? 270 : 90 }}
          transition={{ duration: 0.2 }}
          src="/icons/arrow-icon.svg"
          className='w-6 rotate-90 shrink-0'
          alt=""
        />
      </button>

      <AnimatePresence initial={false}>
        {opened && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className='overflow-hidden'
          >
            <p className='px-4 pb-4 pt-1 text-gray-600 text-base seconde:text-lg leading-relaxed'>
              {descriptionInfo}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default InfoDrop