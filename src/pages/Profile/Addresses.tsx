import { useState } from "react";

type Address = {
  id: number;
  line: string;
  city: string;
  pincode: string;
};

function Addresses() {
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      line: "123 Street",
      city: "Mumbai",
      pincode: "400001",
    },
  ]);

  const removeAddress = (id: number) => {
    setAddresses((prev) =>
      prev.filter((a) => a.id !== id)
    );
  };

  return (
    <div className="mx-auto max-w-3xl p-6 text-white">
      <h1 className="mb-6 text-2xl font-bold">
        Saved Addresses
      </h1>

      <div className="space-y-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="rounded border p-4"
          >
            <p>{addr.line}</p>
            <p>
              {addr.city} - {addr.pincode}
            </p>

            <button
              onClick={() =>
                removeAddress(addr.id)
              }
              className="mt-2 text-red-400"
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Addresses;