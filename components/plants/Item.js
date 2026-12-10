import React, { useState } from "react";
import InfoDrop from "../InfoDrop";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { cartActions } from "../../slices/cartSlice";
import { userActions } from "../../slices/userSlice";
import { uiActions } from "../../slices/uiSlice";
import { addLove, retrieveLove } from "../../slices/itemsSlice";
import { useDispatch, useSelector } from "react-redux";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "../../firebase-config";

function Item() {
  const dispatch = useDispatch();
  const router = useRouter();
  const item = useSelector((state) => state.items.itemsItems).find(
    (entry) => entry.id == router.query.id
  );
  const userWish = useSelector((state) => state.user.user.wishlist);
  const userUid = useSelector((state) => state.user.user.docId);
  const userConnected = useSelector((state) => state.user.connected);

  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [imageSelected, setImageSelected] = useState(0);

  if (!item) {
    return null;
  }

  const diapoImages = [item.mainPic, item.secPic, item.thirdPic].filter(Boolean);
  const unitPrice = parseFloat(item.price);
  const lineTotal = Number.isFinite(unitPrice)
    ? `$${(unitPrice * quantity).toFixed(2)}`
    : `${item.price}$`;
  const formattedUnitPrice = Number.isFinite(unitPrice)
    ? `$${unitPrice.toFixed(2)}`
    : `${item.price}$`;

  function addToCart() {
    dispatch(
      cartActions.ADD_TO_CART({
        id: item.id,
        title: item.title,
        price: item.price,
        quantity: quantity,
        total: item.price,
        mainPic: item.mainPic,
      })
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  async function addToWish() {
    if (userConnected) {
      if (db && userUid) {
        const itemRefrence = doc(db, "users", userUid);
        if (userWish.find((entry) => parseInt(entry) == router.query.id)) {
          dispatch(userActions.ADD_TO_WISH(router.query.id));
          await updateDoc(itemRefrence, {
            wishlist: userWish.filter((entry) => parseInt(entry) != router.query.id),
          });
          await dispatch(retrieveLove(router.query.id, item.uid, item.loves));
        } else {
          dispatch(userActions.ADD_TO_WISH(router.query.id));
          await updateDoc(itemRefrence, {
            wishlist: [...userWish, router.query.id],
          });
          await dispatch(addLove(router.query.id, item.uid, item.loves));
        }
      } else {
        dispatch(userActions.ADD_TO_WISH(router.query.id));
      }
    } else {
      dispatch(uiActions.showProfile());
    }
  }

  return (
    <div className="md:min-h-screen text-black w-full pt-24 md:flex justify-center seconde:px-40 md:pb-12 px-4">
      <div className="flex flex-col w-full px-3 pt-5 gap-3 md:flex-5">
        <div className="w-full aspect-square bg-stone-50 rounded-lg flex items-center justify-center p-6 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.img
              key={imageSelected}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              src={diapoImages[imageSelected] || diapoImages[0]}
              className="max-w-full max-h-full object-contain"
              alt={item.title}
            />
          </AnimatePresence>
        </div>

        <div className="flex gap-3">
          {diapoImages.map((src, idx) => (
            <button
              key={idx}
              suppressHydrationWarning
              type="button"
              onClick={() => setImageSelected(idx)}
              className={`w-1/3 aspect-square bg-stone-50 rounded-md p-2 flex items-center justify-center border-2 transition-all cursor-pointer ${
                imageSelected === idx
                  ? "border-[#7D916C] shadow-sm"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={src} alt={`${item.title} view ${idx + 1}`} className="max-h-full object-contain" />
            </button>
          ))}
        </div>
      </div>

      <div className="md:flex-7 md:pr-24 md:pl-12 md:pt-10 mt-8 md:mt-0">
        <div className="flex justify-between items-center pb-6 mb-8 border-b border-stone-200">
          <div>
            <h1 className="text-3xl seconde:text-5xl">{item.title}</h1>
            <p className="text-lg seconde:text-xl text-gray-400">{item.type}</p>
          </div>
          <div>
            <p className="text-2xl seconde:text-4xl font-semibold tabular-nums text-[#58674c]">
              {formattedUnitPrice}
            </p>
          </div>
        </div>

        <div className="flex justify-around items-center gap-3 mb-6">
          <div className="flex flex-col seconde:flex-row justify-center items-center border border-stone-200 seconde:border-none seconde:flex-auto rounded-md px-4 py-3 text-base text-gray-500">
            <img className="w-8 seconde:w-9 mb-2 seconde:mb-0 seconde:mr-3" src="/icons/cartt-icon-black.svg" alt="" />
            <p>Best buy</p>
          </div>
          <div className="flex flex-col seconde:flex-row justify-center items-center border border-stone-200 seconde:border-none rounded-md seconde:flex-auto px-4 py-3 text-base text-gray-500">
            <img className="w-8 seconde:w-9 mb-2 seconde:mb-0 seconde:mr-3" src="/icons/stars-icon-black.svg" alt="" />
            <p>Aesthetic</p>
          </div>
          <div className="flex flex-col seconde:flex-row justify-center items-center border border-stone-200 seconde:border-none seconde:flex-auto rounded-md px-4 py-3 text-base text-gray-500">
            <img className="w-8 seconde:w-9 mb-2 seconde:mb-0 seconde:mr-3" src="/icons/sun-icon-black.svg" alt="" />
            <p>Needs sun</p>
          </div>
        </div>

        <div className="mt-4 flex flex-col">
          <InfoDrop
            titleInfo="Description"
            descriptionInfo={item.description}
            descHeight={200}
          />
          <InfoDrop
            titleInfo={`How to treat a ${item.type}`}
            descriptionInfo={item.likes}
            descHeight={200}
          />
        </div>

        <div className="flex flex-wrap gap-4 mt-10 items-center justify-between">
          <div className="flex items-center border border-stone-300 rounded-md bg-white overflow-hidden">
            <button
              suppressHydrationWarning
              type="button"
              aria-label="Decrease quantity"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="px-4 py-3 text-lg text-gray-700 hover:bg-stone-100 active:bg-stone-200 transition cursor-pointer"
            >
              -
            </button>
            <span className="px-4 py-3 text-base font-semibold tabular-nums min-w-[3rem] text-center">
              {quantity}
            </span>
            <button
              suppressHydrationWarning
              type="button"
              aria-label="Increase quantity"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              className="px-4 py-3 text-lg text-gray-700 hover:bg-stone-100 active:bg-stone-200 transition cursor-pointer"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-4 flex-1 md:flex-initial justify-end">
            <button
              suppressHydrationWarning
              type="button"
              onClick={addToCart}
              className={`flex-auto md:flex-initial md:px-8 rounded-md transition-all duration-200 active:scale-[0.98] text-white border py-3.5 px-6 text-[17px] flex items-center justify-center gap-4 shadow-sm hover:shadow whitespace-nowrap cursor-pointer ${
                added
                  ? "bg-[#58674c] border-[#58674c]"
                  : "bg-[#7D916C] hover:bg-[#657557] border-[#7D916C]"
              }`}
            >
              <span>{added ? "Added to cart" : "Add to cart"}</span>
              <span className="pl-4 border-l border-white/30 font-semibold tabular-nums">
                {lineTotal}
              </span>
            </button>

            <button
              suppressHydrationWarning
              type="button"
              onClick={addToWish}
              aria-label="Toggle wishlist"
              className="rounded-full p-2.5 transition hover:bg-[#7c7c7c2c] active:scale-90 cursor-pointer text-center flex flex-col items-center"
            >
              {userConnected && userWish.find((entry) => entry == router.query.id) ? (
                <img className="w-8" src="/icons/heart-icon-black-filled.svg" alt="" />
              ) : (
                <img className="w-8" src="/icons/heart-icon-black.svg" alt="" />
              )}
              <span className="text-xs tabular-nums text-gray-600">{item.loves}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Item;
