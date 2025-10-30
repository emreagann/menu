import { createContext,useState} from "react";
export const FavoriteContext = createContext({
          ids: [],
          addToFavorites: (id) => {},
          removeFromFavorites: (id) => {},
});
function FavoriteContextProvider({ children }) {
          const [favoriteFoodIds, setFavoriteFoodIds] = useState([]);
          function addToFavorites(id) {
                    setFavoriteFoodIds((current) => [...current, id]);
          }
           function removeFromFavorites(id) {
                    setFavoriteFoodIds((current) => current.filter((foodId) => foodId !== id));
          }
          const value = {
                    ids: favoriteFoodIds,
                    addToFavorites: addToFavorites,
                    removeFromFavorites: removeFromFavorites,
          };
          return <FavoriteContext.Provider value={value}>{children}</FavoriteContext.Provider>;
}
export default FavoriteContextProvider;