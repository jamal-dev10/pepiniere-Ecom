import SectionItem from './SectionItem'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'

function ItemsSection({ filterss, onReset, onSortChange }) {
  const storeItems = useSelector((state) => state.items.itemsItems)

  const itemsToshow = useMemo(() => {
    let list = [...storeItems]

    if (filterss) {
      if (filterss.search) {
        const q = filterss.search.toLowerCase()
        list = list.filter(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            (item.type && item.type.toLowerCase().includes(q))
        )
      }

      if (filterss.min !== '' && filterss.min !== undefined) {
        const min = parseFloat(filterss.min)
        if (!Number.isNaN(min)) {
          list = list.filter((item) => parseFloat(item.price) >= min)
        }
      }

      if (filterss.max !== '' && filterss.max !== undefined) {
        const max = parseFloat(filterss.max)
        if (!Number.isNaN(max)) {
          list = list.filter((item) => parseFloat(item.price) <= max)
        }
      }

      const selectedTypes = []
      if (filterss.pl) selectedTypes.push('Peace lily')
      if (filterss.scc) selectedTypes.push('Succulent')
      if (filterss.csp) selectedTypes.push('Curly Spider Plant')
      if (filterss.sp) selectedTypes.push('Snake plant')
      if (filterss.rce) selectedTypes.push('Red Chinese evergreen')

      if (selectedTypes.length > 0) {
        list = list.filter((item) => selectedTypes.includes(item.type))
      }

      if (filterss.sort === 'price-asc') {
        list.sort((a, b) => parseFloat(a.price) - parseFloat(b.price))
      } else if (filterss.sort === 'price-desc') {
        list.sort((a, b) => parseFloat(b.price) - parseFloat(a.price))
      } else if (filterss.sort === 'popular') {
        list.sort((a, b) => (b.loves || 0) - (a.loves || 0))
      }
    }

    return list
  }, [storeItems, filterss])

  return (
    <div className='md:flex-3 flex flex-col'>
      <div className='flex flex-wrap items-center justify-between gap-4 px-2 pb-4 mb-4 border-b border-stone-200 text-black'>
        <p className='text-sm text-gray-500 tabular-nums'>
          Showing <span className='font-semibold text-black'>{itemsToshow.length}</span> of {storeItems.length} plants
        </p>
        <div className='flex items-center gap-2 text-sm'>
          <label htmlFor='shop-sort' className='text-gray-500'>Sort by</label>
          <select
            id='shop-sort'
            value={filterss?.sort || 'featured'}
            onChange={(e) => onSortChange && onSortChange(e.target.value)}
            className='bg-stone-50 border border-stone-200 rounded-md px-3 py-1.5 text-black focus:outline-none focus:border-[#7D916C] cursor-pointer'
          >
            <option value='featured'>Featured</option>
            <option value='price-asc'>Price: Low to High</option>
            <option value='price-desc'>Price: High to Low</option>
            <option value='popular'>Most Loved</option>
          </select>
        </div>
      </div>

      {itemsToshow.length > 0 ? (
        <div className='flex flex-wrap items-stretch'>
          {itemsToshow.map((plant) => (
            <SectionItem
              key={plant.id}
              id={plant.id}
              title={plant.title}
              type={plant.type}
              price={plant.price}
              mainPic={plant.mainPic}
            />
          ))}
        </div>
      ) : (
        <div className='w-full py-20 px-6 text-center text-black bg-stone-50 rounded-lg border border-stone-200'>
          <h2 className='text-2xl mb-2 yoyo'>No matching plants found</h2>
          <p className='text-gray-500 mb-6'>Try adjusting your search or clearing the active filters.</p>
          <button
            suppressHydrationWarning
            type='button'
            onClick={onReset}
            className='px-6 py-2.5 rounded-md bg-[#7D916C] hover:bg-[#657457] text-white transition cursor-pointer'
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  )
}

export default ItemsSection