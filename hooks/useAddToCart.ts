import { useCart } from "@/store/cart-store";

export function useAddToCart() {
  const addItem = useCart((state) => state.addItem);

  return (item: {
    id: number;
    name: string;
    price: number;
    image: string;
    color?: string;
    size?: string;
    quantity?: number;
  }) => {
    addItem({
      ...item,
      id: String(item.id),
      quantity: item.quantity ?? 1,
    });
  };
}