import React, { useMemo } from "react";
import AnimatedList from "@/components/product/product-list-preview";
import { formatCurrency } from "@/hooks/formatCurrency";
import { useUserCartQuery } from "@/hooks/useUserCartQuery";
import useCartStore from "@/store/cartStore";
import { useShippingStore } from "@/store/shippingStore";
import { useSessionUser } from "@/context/sessionContext";

export default function CheckoutSidebar() {
  const { data: session } = useSessionUser();
  const { cart } = useCartStore();
  const { data: userCart } = useUserCartQuery(session?.user.id || "");
  const currentCart = userCart || cart;
  const { shippingPrice } = useShippingStore();
  console.log("currentCart", currentCart);
  // Memoize currentCart chỉ khi cart hoặc userCart thay đổi
  const memoizedItems = useMemo(() => currentCart, [currentCart]);

  // Tính tổng giá trị checkout và memoize giá trị này
  const totalCheckoutPrice = useMemo(() => {
    return (
      (currentCart?.totalPrice || currentCart?.totalDiscount || 0) +
      shippingPrice
    );
  }, [currentCart?.totalDiscount, currentCart?.totalPrice, shippingPrice]);

  return (
    <div className="size-full">
      <nav className="w-full space-y-4 font-oxygen">
        <h5 className="text-3xl font-bold ">Summary</h5>
        <div className="overflow-hidden h-[55vh] border border-emerald-500 shadow-md p-2 rounded-xl overflow-y-auto">
          <AnimatedList
            items={memoizedItems}
            showGradients={true}
            enableArrowNavigation={true}
            displayScrollbar={true}
          />
        </div>
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-sm font-bold">
              Subtotal ({currentCart?.itemCount})
            </h4>
            <p className="text-base text-gray-500">
              {formatCurrency(
                currentCart?.totalPrice || currentCart?.totalDiscount || 0
              )}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-sm font-bold">Shipping</h4>
            <p className="text-base text-gray-500">
              {formatCurrency(shippingPrice)}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-xl font-bold">Total</h4>
            <p className="text-xl text-gray-500">
              {formatCurrency(totalCheckoutPrice)}
            </p>
          </div>
        </div>
      </nav>
    </div>
  );
}
