import { useState } from "react";
import { CartItem } from "../../lib/types/search";

const CART_KEY = "cartData";

const useBasket = () => {
  // sahifa yangilanganda ham savat saqlanib qolishi uchun localStorage'dan o'qiymiz
  const cartJson: string | null = localStorage.getItem(CART_KEY);
  const currentCart: CartItem[] = cartJson ? JSON.parse(cartJson) : [];
  const [cartItems, setCartItems] = useState<CartItem[]>(currentCart);

  const saveCart = (cart: CartItem[]) => {
    setCartItems(cart);
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  };

  /** input.quantity — nechta qo'shilishi (odatda 1) **/
  const onAdd = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (exist) {
      const cartUpdate = cartItems.map((item) =>
        item._id === input._id
          ? { ...exist, quantity: exist.quantity + input.quantity }
          : item
      );
      saveCart(cartUpdate);
    } else {
      saveCart([...cartItems, { ...input }]);
    }
  };

  const onRemove = (input: CartItem) => {
    const exist = cartItems.find((item) => item._id === input._id);
    if (!exist) return;
    if (exist.quantity === 1) {
      saveCart(cartItems.filter((item) => item._id !== input._id));
    } else {
      saveCart(
        cartItems.map((item) =>
          item._id === input._id
            ? { ...exist, quantity: exist.quantity - 1 }
            : item
        )
      );
    }
  };

  const onDelete = (input: CartItem) => {
    saveCart(cartItems.filter((item) => item._id !== input._id));
  };

  const onDeleteAll = () => {
    setCartItems([]);
    localStorage.removeItem(CART_KEY);
  };

  return { cartItems, onAdd, onRemove, onDelete, onDeleteAll };
};

export default useBasket;
