import { createContext, useContext, useState } from 'react';

const Ctx = createContext(null);

// Most wishes a card can hold, so the poster text stays large and readable.
export const MAX_WISHES = 6;

// State lives in memory only: any page refresh starts a fresh card.
// (CardPage redirects to the first page when anything is missing.)
export function WishProvider({ children }) {
  const [wishes, setWishes] = useState([]);
  const [photo, setPhoto] = useState(null);
  const [name, setName] = useState('');

  const toggleWish = (id) =>
    setWishes((w) =>
      w.includes(id) ? w.filter((x) => x !== id) : w.length >= MAX_WISHES ? w : [...w, id]
    );

  const reset = () => {
    setWishes([]);
    setPhoto(null);
    setName('');
  };

  return (
    <Ctx.Provider value={{ wishes, toggleWish, photo, setPhoto, name, setName, reset }}>
      {children}
    </Ctx.Provider>
  );
}

export const useWish = () => useContext(Ctx);
