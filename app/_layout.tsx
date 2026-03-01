import { Stack } from "expo-router";
import { CartProvider } from "@/components/CartContext";
import { WishlistProvider } from "@/components/WishlistContext";

export default function RootLayout() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </WishlistProvider>
    </CartProvider>
  );
}
