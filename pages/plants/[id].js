import React, { useEffect, useState } from 'react'
import Head from 'next/head'
import Layout from '../../components/Layout'
import Item from '../../components/plants/Item'
import { useRouter } from 'next/router'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase-config'
import { FALLBACK_PLANTS } from '../../slices/itemsSlice'

function PlantId() {
  const router = useRouter()
  const [items, setItems] = useState([])
  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)

  async function getItems() {
    if (!db) {
      setItems(FALLBACK_PLANTS)
      setLoading(false)
      return
    }
    try {
      const itemsRefrence = collection(db, 'items')
      const itemsDocs = await getDocs(itemsRefrence)
      const data = itemsDocs.docs.map((doc) => ({ ...doc.data(), uid: doc.id }))
      setItems(data.length ? data : FALLBACK_PLANTS)
    } catch (err) {
      console.warn('[AI Studio] Firestore unavailable — using fallback catalog', err)
      setItems(FALLBACK_PLANTS)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getItems()
  }, [])

  useEffect(() => {
    if (items.length !== 0 && router.query.id) {
      setItem(items.find((entry) => entry.id == router.query.id) || null)
    }
  }, [items, router.query.id])

  return (
    <>
      <Head>
        <title>{loading || !item ? 'loading...' : item.title} | Springler</title>
      </Head>
      <div>
        <Layout>
          {loading || !item ? (
            <div className='min-h-screen flex justify-center items-center text-black'>
              <img className='w-56' src="/logoTwo.svg" alt="" />
            </div>
          ) : (
            <Item />
          )}
        </Layout>
      </div>
    </>
  )
}

export default PlantId