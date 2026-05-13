import { useCart } from "@/store/cart";

export function useAddToCart() {
  const addToCart = useCart((state) => state.addToCart);

  return (item: {
    id: number;
    name: string;
    price: number;
    image: string;
    color?: string;
    size?: string;
    quantity?: number;
  }) => {
    addToCart({
      ...item,
      quantity: item.quantity ?? 1,
    });
  };
}