import React, { createContext, useContext, useState, ReactNode } from "react";
import { Product } from "../types";

interface WishlistContextType {
  wishlist: Product[];
  likedProducts: Set<string>;
  addToWishlist: (product: Product) => void;
  removeFromWishlist: (productId: string) => void;
  isLiked: (productId: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [likedProducts, setLikedProducts] = useState<Set<string>>(new Set());

  const addToWishlist = (product: Product) => {
    setWishlist((prevWishlist) => [...prevWishlist, product]);
    setLikedProducts((prevLiked) => new Set(prevLiked).add(product.id));
  };

  const removeFromWishlist = (productId: string) => {
    setWishlist((prevWishlist) => prevWishlist.filter((item) => item.id !== productId));
    setLikedProducts((prevLiked) => {
      const updatedLiked = new Set(prevLiked);
      updatedLiked.delete(productId);
      return updatedLiked;
    });
  };

  const isLiked = (productId: string): boolean => likedProducts.has(productId);

  return (
    <WishlistContext.Provider
      value={{ wishlist, likedProducts, addToWishlist, removeFromWishlist, isLiked }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = (): WishlistContextType => {
  const context = useContext(WishlistContext);
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};
