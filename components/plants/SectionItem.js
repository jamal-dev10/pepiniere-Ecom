import Link from 'next/link'
import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cartActions } from '../../slices/cartSlice'
import { doc, updateDoc } from 'firebase/firestore'
import { uiActions } from '../../slices/uiSlice'
import { userActions } from '../../slices/userSlice'
import { addLove, retrieveLove } from "../../slices/itemsSlice"
import { db } from '../../firebase-config'

function SectionItem({ title, mainPic, type, price, id }) {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const userConnected = useSelector(state => state.user.connected)
  const userUid = useSelector(state => state.user.user.docId)
  const userWish = useSelector(state => state.user.user.wishlist)
  const item = useSelector(state => state.items.itemsItems).find((entry) => entry.id == id)
  const formattedPrice = Number.isFinite(Number(price)) ? `$${Number(price).toFixed(2)}` : `${price}$`

  async function addToCart(event) {
    event.preventDefault()
    event.stopPropagation()
    dispatch(cartActions.ADD_TO_CART({ id: id, title: title, price: price, quantity: 1, total: price, mainPic: mainPic }))
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  async function addToWish(e) {
    e.preventDefault()
    e.stopPropagation()
    if (userConnected) {
      if (db && userUid) {
        const itemRefrence = doc(db, 'users', userUid)
        if (userWish.find((entry) => parseInt(entry) == id)) {
          dispatch(userActions.ADD_TO_WISH(id))
          await updateDoc(itemRefrence, { wishlist: userWish.filter((entry) => parseInt(entry) != id) })
          await dispatch(retrieveLove(id, item.uid, item.loves))
        } else {
          dispatch(userActions.ADD_TO_WISH(id))
          await updateDoc(itemRefrence, { wishlist: [...userWish, id] })
          await dispatch(addLove(id, item.uid, item.loves))
        }
      } else {
        dispatch(userActions.ADD_TO_WISH(id))
      }
    } else {
      dispatch(uiActions.showProfile())
    }
  }

  return (
    <Link href={{ pathname: '/plants/[id]', query: { id: id } }}>
      <div className='border-gray-200 md:border-none md:w-1/3 w-1/2 md:p-4 p-2 transition text-black flex flex-col justify-between hover:bg-stone-50 rounded-lg cursor-pointer group'>
        <div>
          <div className='w-full aspect-square bg-stone-50 rounded-md p-3 mb-3 flex items-center justify-center overflow-hidden'>
            <img src={mainPic} alt={title} className='w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-200' />
          </div>
          <div className='flex justify-between items-baseline gap-2'>
            <div className='min-w-0'>
              <h1 className='text-lg md:text-2xl -mb-1 group-hover:text-[#7D916C] transition truncate'>{title}</h1>
              <p className='text-xs md:text-sm text-gray-400 truncate'>{type}</p>
            </div>
            <p className='md:text-xl text-base font-semibold tabular-nums text-[#58674c] whitespace-nowrap shrink-0'>
              {formattedPrice}
            </p>
          </div>
        </div>

        <div className='flex gap-3 mt-6 items-center'>
          <button
            suppressHydrationWarning
            onClick={addToCart}
            className={`flex-auto flex items-center justify-between px-4 py-2.5 rounded-md border transition-all duration-200 active:scale-[0.98] text-[14px] md:text-[15px] font-normal whitespace-nowrap ${
              added
                ? 'bg-[#58674c] border-[#58674c] text-white'
                : 'border-[#7D916C] text-[#58674c] bg-white hover:bg-[#7D916C] hover:text-white'
            }`}
          >
            <span>{added ? 'Added to cart' : 'Add to cart'}</span>
            <span className='tabular-nums font-semibold ml-2 opacity-90'>{formattedPrice}</span>
          </button>
          <div
            onClick={addToWish}
            className='rounded-full p-2 transition hover:bg-[#7c7c7c2c] cursor-pointer shrink-0'
          >
            {userConnected && userWish.find((entry) => entry == id) ? (
              <img className="w-6 md:w-7" src="/icons/heart-icon-black-filled.svg" alt="Remove from wishlist" />
            ) : (
              <img className="w-6 md:w-7" src="/icons/heart-icon-black.svg" alt="Add to wishlist" />
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}

export default SectionItem