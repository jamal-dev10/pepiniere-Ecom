import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import FiltersSection from './FiltersSection'
import ItemsSection from './ItemsSection'

function Shop() {
  const router = useRouter()
  const [filterss, setFilterss] = useState({
    search: '',
    min: '',
    max: '',
    scc: false,
    csp: false,
    sp: false,
    rce: false,
    pl: false,
    sort: 'featured',
  })

  useEffect(() => {
    if (typeof router.query.search === 'string') {
      setFilterss((prev) => ({ ...prev, search: router.query.search }))
    }
  }, [router.query.search])

  function resetFilters() {
    setFilterss({
      search: '',
      min: '',
      max: '',
      scc: false,
      csp: false,
      sp: false,
      rce: false,
      pl: false,
      sort: 'featured',
    })
    if (router.query.search) {
      router.replace('/plants', undefined, { shallow: true })
    }
  }

  return (
    <div className='flex md:px-24 seconde:px-44 pt-32 pb-16 gap-8 seconde:flex-row flex-col'>
      <FiltersSection
        filters={filterss}
        onChangeFilters={setFilterss}
        onReset={resetFilters}
      />
      <ItemsSection
        filterss={filterss}
        onReset={resetFilters}
        onSortChange={(sort) => setFilterss((prev) => ({ ...prev, sort }))}
      />
    </div>
  )
}

export default Shop