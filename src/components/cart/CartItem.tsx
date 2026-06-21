import type { CartItem as Item } from "../../types/cart";

interface Props {
  item: Item;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
}

function CartItem({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: Props) {
  return (
    <div className="border p-4 rounded-lg">
      <h3>{item.productName}</h3>

      <p>₹{item.price}</p>

      <div>
        <button onClick={onDecrease}>
          -
        </button>

        <span>{item.quantity}</span>

        <button onClick={onIncrease}>
          +
        </button>
      </div>

      <button onClick={onRemove}>
        Remove
      </button>
    </div>
  );
}

export default CartItem;