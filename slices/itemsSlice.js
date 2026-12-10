import { createSlice } from "@reduxjs/toolkit";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase-config";

export const FALLBACK_PLANTS = [
  {
    id: 1,
    uid: "1",
    title: "Susie",
    type: "Peace lily",
    price: 9.99,
    loves: 24,
    mainPic: "/images/plant_cut_3.png",
    secPic: "/images/plant_cut_1.png",
    thirdPic: "/images/plant_cut_4.png",
    description: "An elegant Peace Lily with lush glossy foliage and graceful white blooms that purify indoor air.",
    likes: "Keep soil lightly moist and place in bright, indirect sunlight.",
  },
  {
    id: 2,
    uid: "2",
    title: "Pippa",
    type: "Snake plant",
    price: 12.99,
    loves: 31,
    mainPic: "/images/plant_cut_4.png",
    secPic: "/images/plant_cut_3.png",
    thirdPic: "/images/plant_cut_1.png",
    description: "A resilient Snake Plant with upright architectural leaves, ideal for bedrooms and busy spaces.",
    likes: "Allow soil to dry completely between waterings; thrives in low to bright light.",
  },
  {
    id: 3,
    uid: "3",
    title: "Lyla",
    type: "Succulent",
    price: 7.99,
    loves: 19,
    mainPic: "/images/plant_cut_1.png",
    secPic: "/images/plant_cut_4.png",
    thirdPic: "/images/plant_cut_3.png",
    description: "A compact, sun-loving succulent with plump geometric rosettes that bring warmth to any windowsill.",
    likes: "Water sparingly every 2 weeks and place in a bright, sunny spot.",
  },
  {
    id: 4,
    uid: "4",
    title: "Chloe",
    type: "Curly Spider Plant",
    price: 14.99,
    loves: 16,
    mainPic: "/images/plant_cut_3.png",
    secPic: "/images/plant_cut_1.png",
    thirdPic: "/images/plant_cut_4.png",
    description: "Playful arching ribbons of variegated green make this Curly Spider Plant a lively hanging accent.",
    likes: "Prefers bright indirect light and moderate weekly watering.",
  },
  {
    id: 5,
    uid: "5",
    title: "Ruby",
    type: "Red Chinese evergreen",
    price: 16.99,
    loves: 22,
    mainPic: "/images/plant_cut_4.png",
    secPic: "/images/plant_cut_3.png",
    thirdPic: "/images/plant_cut_1.png",
    description: "Striking pink-edged foliage brings a pop of color to shaded corners and home offices.",
    likes: "Keep in medium indirect light and water when the top inch of soil feels dry.",
  },
];

const itemsInitialState = {
  itemsItems: [],
};

export function getItems() {
  return async (dispatch) => {
    if (!db) {
      dispatch(itemsSlice.actions.SET_STORE_ITEMS(FALLBACK_PLANTS));
      return;
    }
    try {
      const itemsRefrence = collection(db, "items");
      const itemsDocs = await getDocs(itemsRefrence);
      const data = itemsDocs.docs.map((docSnap) => ({
        ...docSnap.data(),
        uid: docSnap.id,
      }));
      dispatch(
        itemsSlice.actions.SET_STORE_ITEMS(data.length ? data : FALLBACK_PLANTS)
      );
    } catch (err) {
      console.warn("[AI Studio] Firestore unavailable — using fallback catalog", err);
      dispatch(itemsSlice.actions.SET_STORE_ITEMS(FALLBACK_PLANTS));
    }
  };
}

export function addLove(id, uid, lovess) {
  return async (dispatch) => {
    dispatch(itemsSlice.actions.SET_ITEMS({ op: 1, id: id }));
    if (!db || !uid) return;
    try {
      const itemRefrence = doc(db, "items", uid);
      await updateDoc(itemRefrence, { loves: lovess + 1 });
    } catch (err) {
      console.warn("[AI Studio] Could not persist love update", err);
    }
  };
}

export function retrieveLove(id, uid, lovess) {
  return async (dispatch) => {
    dispatch(itemsSlice.actions.SET_ITEMS({ op: 0, id: id }));
    if (!db || !uid) return;
    try {
      const itemRefrence = doc(db, "items", uid);
      await updateDoc(itemRefrence, { loves: lovess - 1 });
    } catch (err) {
      console.warn("[AI Studio] Could not persist love update", err);
    }
  };
}

const itemsSlice = createSlice({
  name: "items",
  initialState: itemsInitialState,
  reducers: {
    SET_STORE_ITEMS(state, { payload }) {
      state.itemsItems = [...payload];
    },
    SET_ITEMS(state, { payload }) {
      if (payload.op == 1) {
        state.itemsItems = state.itemsItems.map((item) =>
          item.id == payload.id ? { ...item, loves: item.loves + 1 } : item
        );
      } else if (payload.op == 0) {
        state.itemsItems = state.itemsItems.map((item) =>
          item.id == payload.id ? { ...item, loves: item.loves - 1 } : item
        );
      }
    },
  },
});

export default itemsSlice.reducer;
export const itemsActions = itemsSlice.actions;
