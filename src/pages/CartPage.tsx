import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ApiError } from "../api/client";
import { useAuthStore } from "../store/useAuthStore";
import {
  selectCartCount,
  selectCartTotal,
  useCartStore,
} from "../store/useCartStore";

export default function CartPage() {
  const isAuth = useAuthStore((s) => s.isAuth);
  const openAuthModal = useAuthStore((s) => s.openAuthModal);
  const {
    items,
    setQuantity,
    removeItem,
    clearCart,
    placeOrder,
    syncCart,
  } = useCartStore();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const count = selectCartCount(items);
  const total = selectCartTotal(items);

  useEffect(() => {
    if (isAuth) {
      void syncCart();
    }
  }, [isAuth, syncCart]);

  const handlePlaceOrder = async () => {
    setError(null);
    setSubmitting(true);
    try {
      await placeOrder();
      setOrderPlaced(true);
    } catch (err) {
      setError(
        err instanceof ApiError ? err.message : "Could not place order",
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (!isAuth) {
    return (
      <main className="min-h-screen bg-[#f9f3e9] pt-30 pb-16 px-4">
        <div className="max-w-360 mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4f2d20] mb-2">
            Your cart
          </h1>
          <p className="text-sm text-neutral-600 mb-6">
            Sign in to view your cart and place orders.
          </p>
          <button
            type="button"
            onClick={() => openAuthModal("login")}
            className="rounded-xl bg-[#4f2d20] px-6 py-3 text-sm text-[#fefbf3]"
          >
            Sign in
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f9f3e9] pt-30 pb-16 px-4">
      <div className="max-w-360 mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-[#4f2d20] mb-2">
          Your cart
        </h1>
        <p className="text-sm text-neutral-600 mb-8">
          {orderPlaced
            ? "Thanks — your order was placed."
            : count === 0
              ? "Drinks and beans you add will appear here."
              : `${count} item${count === 1 ? "" : "s"} in your cart.`}
        </p>

        {error ? <p className="mb-4 text-sm text-red-700">{error}</p> : null}

        {items.length === 0 ? (
          <div className="rounded-2xl border border-amber-200 bg-white p-8 text-center">
            <p className="text-neutral-600 mb-6">
              {orderPlaced
                ? "Cart cleared after checkout."
                : "Your cart is empty."}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/menu"
                className="rounded-xl bg-[#4f2d20] px-6 py-3 text-sm text-[#fefbf3] transition hover:opacity-90"
              >
                Browse drinks
              </Link>
              <Link
                to="/beans"
                className="rounded-xl border border-[#4f2d20] px-6 py-3 text-sm text-[#4f2d20] transition hover:bg-[#4f2d20] hover:text-[#fefbf3]"
              >
                Browse beans
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
            <ul className="space-y-4">
              {items.map((item) => {
                const key = `${item.type}-${item.id}-${item.size}`;
                const lineTotal = item.price * item.quantity;

                return (
                  <li
                    key={key}
                    className="flex flex-col gap-4 rounded-2xl border border-amber-100 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl border border-amber-100 bg-amber-50">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="h-full w-full object-contain"
                          loading="lazy"
                        />
                      ) : null}
                    </div>

                    <div className="min-w-0 flex-1">
                      <Link
                        to={
                          item.type === "drink"
                            ? `/menu/${item.id}`
                            : `/beans/${item.id}`
                        }
                        className="font-semibold text-[#4f2d20] hover:underline"
                      >
                        {item.title}
                      </Link>
                      <p className="mt-1 text-xs uppercase tracking-wide text-neutral-500">
                        {item.type} · {item.size}g · ${item.price} USD
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <div className="inline-flex items-center overflow-hidden rounded-full border border-amber-200">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            className="px-3 py-1.5 text-sm text-[#4f2d20] hover:bg-amber-50"
                            onClick={() =>
                              void setQuantity(
                                {
                                  id: item.id,
                                  type: item.type,
                                  size: item.size,
                                },
                                item.quantity - 1,
                              )
                            }
                          >
                            −
                          </button>
                          <span className="min-w-8 text-center text-sm text-[#4f2d20]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            className="px-3 py-1.5 text-sm text-[#4f2d20] hover:bg-amber-50"
                            onClick={() =>
                              void setQuantity(
                                {
                                  id: item.id,
                                  type: item.type,
                                  size: item.size,
                                },
                                item.quantity + 1,
                              )
                            }
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          className="text-xs text-neutral-500 underline hover:text-[#4f2d20]"
                          onClick={() =>
                            void removeItem({
                              id: item.id,
                              type: item.type,
                              size: item.size,
                            })
                          }
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="text-right font-semibold text-[#4f2d20] sm:min-w-20">
                      $ {lineTotal} USD
                    </div>
                  </li>
                );
              })}
            </ul>

            <aside className="h-fit rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-[#4f2d20]">Summary</h2>
              <div className="mt-4 flex items-center justify-between text-sm text-neutral-700">
                <span>Items</span>
                <span>{count}</span>
              </div>
              <div className="mt-2 flex items-center justify-between font-semibold text-[#4f2d20]">
                <span>Total</span>
                <span>$ {total} USD</span>
              </div>

              <p className="mt-4 text-xs text-neutral-500">
                No payment gateway — orders are saved to your account.
              </p>

              <button
                type="button"
                disabled={submitting}
                className="mt-4 h-11 w-full rounded-xl bg-[#4f2d20] text-sm text-[#fefbf3] transition hover:opacity-90 disabled:opacity-60"
                onClick={() => void handlePlaceOrder()}
              >
                {submitting ? "Placing…" : "Place order"}
              </button>

              <button
                type="button"
                className="mt-2 h-11 w-full rounded-xl border border-amber-200 text-sm text-[#4f2d20] transition hover:border-[#4f2d20]"
                onClick={() => {
                  setOrderPlaced(false);
                  void clearCart();
                }}
              >
                Clear cart
              </button>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
