import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getFavourites, writeStorage, storageKeys } from "../utils/storage.js";

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [favourites, setFavourites] = useState(getFavourites);
  useEffect(() => { writeStorage(storageKeys.favourites, favourites); }, [favourites]);
  function toggleFavourite(id) {
    setFavourites((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]);
  }
  const value = useMemo(() => ({ favourites, toggleFavourite }), [favourites]);
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
