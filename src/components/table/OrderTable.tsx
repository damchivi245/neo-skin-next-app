"use client";

import { Order } from "@/app/types/dataType";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { formatCurrency } from "@/hooks/formatCurrency";
import Image from "next/image";
import Link from "next/link";

type OrderTableProps = {
  data: Order[];
  columns: {
    label: string;
    render: (order: Order) => React.ReactNode;
  }[];
};

export const OrderTable = ({ data, columns }: OrderTableProps) => {
  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg text-gray-500">
        No orders found.
      </div>
    );
  }

  return (
    <div className="w-full p-1 border bg-emerald-500 rounded-lg overflow-auto font-oxygen">
      <div className="flex flex-col gap-2 min-w-max">
        {/* Rows */}
        <Accordion type="single" collapsible className="w-full">
          {data.map((order, orderIdx) => (
            <AccordionItem key={order.id} value={order.id}>
              <AccordionTrigger className="flex items-center justify-between text-sm px-2 py-3 bg-emerald-50 rounded-md hover:bg-emerald-100 transition-all">
                <div className="bg-emerald-500 flex-shrink-0 text-white rounded px-2 py-1 text-center">
                  {orderIdx + 1}
                </div>
                {columns.map((col, idx) => (
                  <div key={idx} className="px-2 whitespace-nowrap flex-1">
                    {col.render(order)}
                  </div>
                ))}
              </AccordionTrigger>
              <AccordionContent className="bg-gray-50 px-4 py-3 text-sm space-y-1">
                <div className="flex gap-2 items-start text-xs justify-between">
                  <div>
                    <span className="font-semibold"> ID:</span> {order.id}
                  </div>
                  <div>
                    <span className="font-semibold"> Shipping Type:</span>{" "}
                    {order.shippingType}
                  </div>
                  <div>
                    <p className="font-semibold">
                      Payment with{" "}
                      {order.stripePaymentIntentId
                        ? "Stripe"
                        : order.paypalOrderId
                        ? "PayPal"
                        : "Unknown"}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col gap-2 items-center justify-center p-1 size-full border border-emerald-500 rounded-lg">
                  <Accordion type="multiple" className="w-full">
                    {order.orderItems.map((item, itemIdx) => (
                      <AccordionItem key={item.id} value={item.id}>
                        <AccordionTrigger className="flex items-center justify-between text-sm px-2 gap-2 bg-emerald-50 rounded-md hover:bg-emerald-100 transition-all">
                          <div className="bg-emerald-500 text-white rounded px-2 py-1 text-center flex-shrink-0">
                            {itemIdx + 1}
                          </div>
                          <div className=" flex-1 ">
                            <div className="flex items-center justify-between gap-3 ">
                              <Link
                                href={
                                  `${item?.variant?.product?.handle}` ||
                                  "/products/custom-product"
                                }
                                className="truncate hover:underline"
                              >
                                {item?.variant?.product?.productTitle ||
                                  item?.customization?.productTitle ||
                                  "Unknown Product"}
                              </Link>

                              <span className="whitespace-nowrap">
                                {item?.quantity}
                              </span>

                              <span className="whitespace-nowrap">
                                {formatCurrency(
                                  item?.variant?.discountedPrice > 0
                                    ? item?.variant?.discountedPrice
                                    : item?.variant?.price ||
                                        item?.customization.price
                                )}
                              </span>
                              <span className="whitespace-nowrap">
                                {formatCurrency(item?.price)}
                              </span>
                            </div>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="bg-gray-50 p-2 text-sm space-y-2">
                          <div className="flex gap-4 border border-emerald-500 rounded-lg p-3">
                            {/* Hình ảnh */}
                            <div className="flex-shrink-0">
                              <Image
                                src={
                                  item?.variant?.product?.imageUrl ||
                                  item?.customization?.image ||
                                  "/images/no-image.png"
                                }
                                alt={
                                  item?.variant?.product?.handle ||
                                  "Product Image"
                                }
                                width={120}
                                height={120}
                                className="object-cover size-32 rounded-md"
                              />
                            </div>

                            {/* Thông tin sản phẩm */}
                            <div className="flex-1 flex flex-col justify-between gap-2">
                              <div className="text-gray-700">
                                <span className="font-semibold">Variant:</span>{" "}
                                {item?.variant?.VariantTitle ||
                                  "Custom Variant"}
                              </div>

                              <div className="text-gray-700">
                                <span className="font-semibold">Brand:</span>{" "}
                                {item?.variant?.product?.brand?.BrandsTitle ||
                                  "custom"}
                              </div>

                              <div className="text-gray-700">
                                <span className="font-semibold">Type:</span>{" "}
                                {item?.variant?.product?.productType
                                  ?.ProductTypeTitle ||
                                  item?.customization.type}
                              </div>
                              <div className="text-gray-700">
                                <span className="font-semibold">Weight:</span>{" "}
                                {item?.variant?.grams} grams
                              </div>
                            </div>
                          </div>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
};
