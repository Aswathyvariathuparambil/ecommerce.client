interface Props {
  total: number;
}

function CartSummary({
  total,
}: Props) {
  return (
    <div className="border rounded-lg p-4">
      <h2>Order Summary</h2>

      <p>Total: ₹{total}</p>

      <button>
        Proceed to Checkout
      </button>
    </div>
  );
}

export default CartSummary;