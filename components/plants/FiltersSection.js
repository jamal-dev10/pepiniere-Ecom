import React, { useState } from 'react'
import Link from 'next/link'

const CATEGORY_OPTIONS = [
  { key: 'csp', label: 'Curly Spider Plant' },
  { key: 'sp', label: 'Snake plant' },
  { key: 'pl', label: 'Peace Lily' },
  { key: 'scc', label: 'Succulent' },
  { key: 'rce', label: 'Red Chinese evergreen' },
]

function FiltersSection({ filters, onChangeFilters, onReset }) {
  const [showFilter, setShowFilter] = useState(false)

  const hasActiveFilters = Boolean(
    filters.search ||
    filters.min ||
    filters.max ||
    filters.csp ||
    filters.sp ||
    filters.pl ||
    filters.scc ||
    filters.rce
  )

  function updateField(key, value) {
    onChangeFilters({ ...filters, [key]: value })
  }

  const filterFormContent = (idPrefix) => (
    <div className='p-6 md:p-8 border border-stone-200 rounded-lg bg-white'>
      <div className='pt-2 pb-6 flex items-baseline justify-between'>
        <div>
          <h1 className='text-black text-3xl'>Shop</h1>
          <p className='text-[#7D916C] text-xl'>filters</p>
        </div>
        {hasActiveFilters && (
          <button
            suppressHydrationWarning
            type="button"
            onClick={() => {
              onReset()
              setShowFilter(false)
            }}
            className='text-sm text-[#7D916C] hover:text-[#58674c] underline cursor-pointer'
          >
            Reset all
          </button>
        )}
      </div>

      <div className="w-full relative mb-8">
        <input
          suppressHydrationWarning
          className='h-12 w-full transition-all pr-12 appearance-none rounded-md py-2 px-4 leading-tight focus:outline-none bg-[#d9d9d927] border border-transparent focus:border-[#7D916C]/40 text-base text-black focus:bg-[#d9d9d941] hover:bg-[#d9d9d941]'
          id={`${idPrefix}-search`}
          type="text"
          placeholder="Search plants..."
          value={filters.search}
          onChange={(e) => updateField('search', e.target.value)}
        />
        <span className='py-3 px-3 rounded-md absolute right-0 top-0 pointer-events-none'>
          <img className="w-5" src="/icons/search-icon-black.svg" alt="" />
        </span>
      </div>

      <div className='text-base mb-8'>
        <p className='text-black text-lg mb-4 font-normal'>Categories</p>
        <div className='flex flex-col gap-3'>
          {CATEGORY_OPTIONS.map((cat) => (
            <label
              key={cat.key}
              htmlFor={`${idPrefix}-${cat.key}`}
              className='flex items-center gap-3 cursor-pointer hover:text-black transition-colors select-none'
            >
              <input
                suppressHydrationWarning
                type="checkbox"
                id={`${idPrefix}-${cat.key}`}
                checked={Boolean(filters[cat.key])}
                onChange={(e) => updateField(cat.key, e.target.checked)}
                className='accent-[#7D916C] w-4 h-4 cursor-pointer'
              />
              <span>{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className='mb-8'>
        <p className='text-black text-lg mb-4 font-normal'>Price</p>
        <div className='flex gap-3 items-center justify-between'>
          <div className='text-base flex items-center gap-2'>
            <label htmlFor={`${idPrefix}-min`}>Min</label>
            <input
              suppressHydrationWarning
              type="number"
              id={`${idPrefix}-min`}
              value={filters.min}
              onChange={(e) => updateField('min', e.target.value)}
              placeholder="0"
              className='bg-[#d9d9d927] focus:bg-[#d9d9d941] hover:bg-[#d9d9d941] focus:outline-none rounded-md h-10 w-24 px-3 text-base text-black tabular-nums'
            />
          </div>
          <div className='text-base flex items-center gap-2'>
            <label htmlFor={`${idPrefix}-max`}>Max</label>
            <input
              suppressHydrationWarning
              type="number"
              id={`${idPrefix}-max`}
              value={filters.max}
              onChange={(e) => updateField('max', e.target.value)}
              placeholder="99"
              className='bg-[#d9d9d927] focus:bg-[#d9d9d941] hover:bg-[#d9d9d941] focus:outline-none rounded-md h-10 w-24 px-3 text-base text-black tabular-nums'
            />
          </div>
        </div>
      </div>

      <button
        suppressHydrationWarning
        type="button"
        onClick={() => setShowFilter(false)}
        className="seconde:hidden w-full font-normal transition bg-[#7D916C] hover:bg-[#657457] text-white py-3 px-6 text-[17px] rounded-md cursor-pointer"
      >
        Apply filters
      </button>
    </div>
  )

  return (
    <>
      {showFilter && (
        <div className='text-[#7f7f7f] pt-6 px-4 justify-center w-full flex fixed seconde:hidden top-20 left-0 right-0 bottom-0 bg-white z-40 overflow-y-auto'>
          <div className='w-full max-w-md'>{filterFormContent('mobile')}</div>
        </div>
      )}

      <div className='seconde:hidden text-black flex text-xl px-1 z-10'>
        <div className='flex justify-between w-full'>
          <Link href="/">
            <div className='flex bg-gray-100 hover:bg-gray-200 transition py-2 px-4 gap-2 rounded-md cursor-pointer items-center'>
              <img className='w-5 rotate-180' src="/icons/arrow-icon.svg" alt="Back" />
              <p>Back</p>
            </div>
          </Link>

          <button
            suppressHydrationWarning
            type="button"
            onClick={() => setShowFilter(!showFilter)}
            className='flex bg-gray-100 hover:bg-gray-200 transition py-2 px-4 gap-2 rounded-md cursor-pointer items-center'
          >
            <img className='w-5' src="/icons/filters-icon-black.svg" alt="Filter" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className='text-[#7f7f7f] justify-around flex-1 seconde:block hidden'>
        {filterFormContent('desktop')}
      </div>
    </>
  )
}

export default FiltersSection