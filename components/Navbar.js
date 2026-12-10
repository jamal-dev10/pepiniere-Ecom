import React, { useState, useEffect } from "react";
import Link from "next/link";
import { uiActions } from "../slices/uiSlice";
import { useSelector, useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { cartActions } from "../slices/cartSlice";

function Navbar() {
  const router = useRouter();
  const dispatch = useDispatch();
  const [itemAdded, setItemAdded] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const cartItems = useSelector((state) => state.cart.cartItems);
  const cartCount = cartItems.reduce((sum, item) => sum + (parseInt(item.quantity, 10) || 1), 0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (cartCount !== 0) {
      setItemAdded(true);
      const timer = setTimeout(() => {
        setItemAdded(false);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [cartCount]);

  useEffect(() => {
    const changeBackground = () => {
      if (window.scrollY >= 100 || router.pathname !== "/") {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", changeBackground);
    changeBackground();
    return () => window.removeEventListener("scroll", changeBackground);
  }, [router.pathname]);

  useEffect(() => {
    dispatch(cartActions.GET_CART_ITEMS());
  }, [dispatch]);

  function handleSearch(e) {
    e.preventDefault();
    const q = searchTerm.trim();
    router.push(q ? { pathname: "/plants", query: { search: q } } : "/plants");
  }

  return (
    <nav className={`flex items-center justify-between md:px-48 px-5 fixed top-0 w-full z-20 ${scrolled ? "bg-[#ffffff] shadow-md" : ""} transition-all duration-200`}>
      <div className="flex items-center">
        <Link href="/">
          <img
            className="w-36 pt-2 mr-16 cursor-pointer"
            src={scrolled ? "/logoTwo.svg" : "/logo.svg"}
            alt="Springler"
          />
        </Link>
        <ul className="md:flex gap-16 text-[18px] tracking-widest hidden">
          <li className={`relative group ${scrolled ? "text-black" : ""} hover:opacity-100 ${router.pathname === "/" ? "opacity-100 font-normal" : "opacity-70"}`}>
            <Link href="/">Home</Link>
            <span className={`${router.pathname === "/" ? "w-1/2" : "w-0"} h-[1px] ${scrolled ? "bg-black" : "bg-white"} absolute top-[26px] left-0 group-hover:w-1/2 transition-all`}></span>
          </li>
          <li className={`relative group ${scrolled ? "text-black" : ""} hover:opacity-100 ${router.pathname.startsWith("/plants") ? "opacity-100 font-normal" : "opacity-70"}`}>
            <Link href="/plants">plants</Link>
            <span className={`${router.pathname.startsWith("/plants") ? "w-1/2" : "w-0"} h-[1px] ${scrolled ? "bg-black" : "bg-white"} absolute top-[26px] left-0 group-hover:w-1/2 transition-all`}></span>
          </li>
          <li className={`relative group ${scrolled ? "text-black" : ""} hover:opacity-100 opacity-70`}>
            <Link href="/#why-plants">about</Link>
            <span className={`w-0 h-[1px] ${scrolled ? "bg-black" : "bg-white"} absolute top-[26px] left-0 group-hover:w-1/2 transition-all`}></span>
          </li>
        </ul>
      </div>

      <div className="flex gap-5 items-center">
        <form onSubmit={handleSearch} className="w-80 relative seconde:block hidden">
          <img
            className="w-6 absolute top-3 left-3 pointer-events-none"
            src={scrolled ? "/icons/search-icon-black.svg" : "/icons/search-icon.svg"}
            alt=""
          />
          <input
            suppressHydrationWarning
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={`h-12 w-full transition-all pl-12 pr-24 appearance-none rounded-full py-2 px-4 leading-tight focus:outline-none bg-[#d9d9d927] border-gray-200 ${scrolled ? "text-black placeholder:text-gray-400" : "text-white placeholder:text-white/70"} focus:bg-[#d9d9d941] hover:bg-[#d9d9d941]`}
            id="navbar-search"
            type="text"
            placeholder="Search plants..."
          />
          <button
            suppressHydrationWarning
            type="submit"
            className={`${scrolled ? "text-gray-700 bg-[#bcbcbc41] hover:bg-[#aaaaaa48]" : "text-white bg-[#d9d9d941] hover:bg-[#d9d9d948]"} py-2 px-3 rounded-full absolute right-1 top-1 text-[15px] cursor-pointer transition active:scale-95`}
          >
            Search
          </button>
        </form>

        <button
          suppressHydrationWarning
          type="button"
          aria-label="Account profile"
          onClick={() => dispatch(uiActions.showProfile())}
          className={`w-11 h-11 ml-5 border-[0.7px] rounded-full p-3 ${scrolled ? "hover:bg-[#7c7c7c2c] border-gray-300" : "hover:bg-[#ffffff2c] border-white/60"} transition active:scale-95 cursor-pointer flex items-center justify-center`}
        >
          <img className="w-7" src={scrolled ? "/icons/user-icon-black.svg" : "/icons/user-icon.svg"} alt="Profile" />
        </button>

        <div className="relative">
          <button
            suppressHydrationWarning
            type="button"
            aria-label="Shopping cart"
            onClick={() => dispatch(uiActions.showCart())}
            className={`w-11 h-11 border-[0.7px] rounded-full p-3 transition active:scale-95 ${scrolled ? "hover:bg-[#7c7c7c2c] border-gray-300" : "hover:bg-[#ffffff2c] border-white/60"} cursor-pointer flex items-center justify-center`}
          >
            <img className="w-7" src={scrolled ? "/icons/cart-icon-black.svg" : "/icons/cart-icon.svg"} alt="Cart" />
            {cartCount !== 0 && (
              <span className={`absolute text-xs -top-[5px] -right-[8px] ${scrolled ? "bg-[#7D916C]" : "bg-[#ffffff48] border-[0.7px]"} text-white rounded-full h-[22px] w-[22px] flex justify-center items-center font-normal tabular-nums`}>
                {cartCount}
              </span>
            )}
            {itemAdded && (
              <span className={`animate-ping absolute text-xs -top-[5px] -right-[8px] ${scrolled ? "bg-[#7D916C]" : "bg-[#ffffff48] border-[0.7px]"} text-white rounded-full h-[22px] w-[22px] flex justify-center items-center font-normal`}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
