import React, {
  useRef,
  useState,
  useEffect,
  ReactNode,
  MouseEventHandler,
  // UIEvent,
} from "react";
import { motion, useInView } from "framer-motion";
import { Cart } from "@/app/types/dataType";
import { LocalCart } from "@/store/cartStore";
import { formatCurrency } from "@/hooks/formatCurrency";
import Badge, { badgeClasses } from "@mui/material/Badge";
import { styled } from "@mui/material";

import Image from "next/image";

interface AnimatedItemProps {
  children: ReactNode;
  delay?: number;
  index: number;
  onMouseEnter?: MouseEventHandler<HTMLDivElement>;
  onClick?: MouseEventHandler<HTMLDivElement>;
}
const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -18px;
    right: 4px;
  }
`;
const AnimatedItem: React.FC<AnimatedItemProps> = ({
  children,
  delay = 0,
  index,
  onMouseEnter,
  onClick,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: false });
  return (
    <motion.div
      ref={ref}
      data-index={index}
      onMouseEnter={onMouseEnter}
      onClick={onClick}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
      transition={{ duration: 0.2, delay }}
      className="mb-4 cursor-pointer"
    >
      {children}
    </motion.div>
  );
};

interface AnimatedListProps {
  items?: Cart | LocalCart | null;
  onItemSelect?: (item: string, index: number) => void;
  showGradients?: boolean;
  enableArrowNavigation?: boolean;
  className?: string;
  itemClassName?: string;
  displayScrollbar?: boolean;
  initialSelectedIndex?: number;
}

const AnimatedList: React.FC<AnimatedListProps> = ({
  items,
  onItemSelect,
  // showGradients = true,
  enableArrowNavigation = true,
  className = "",
  itemClassName = "",
  displayScrollbar = true,
  initialSelectedIndex = -1,
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] =
    useState<number>(initialSelectedIndex);
  const [keyboardNav, setKeyboardNav] = useState<boolean>(false);

  // const handleScroll = (e: UIEvent<HTMLDivElement>) => {
  //   const { scrollTop, scrollHeight, clientHeight } =
  //     e.target as HTMLDivElement;
  // };

  // Keyboard navigation: arrow keys, tab, and enter selection
  useEffect(() => {
    if (!enableArrowNavigation) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || (e.key === "Tab" && !e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex((prev) =>
          Math.min(prev + 1, (items?.items?.length ?? 0) - 1)
        );
      } else if (e.key === "ArrowUp" || (e.key === "Tab" && e.shiftKey)) {
        e.preventDefault();
        setKeyboardNav(true);
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === "Enter") {
        if (selectedIndex >= 0 && selectedIndex < (items?.items?.length ?? 0)) {
          e.preventDefault();
          if (onItemSelect) {
            if (items?.items?.[selectedIndex] !== undefined) {
              onItemSelect(
                items.items[selectedIndex]?.variant.product.productTitle ?? "",
                selectedIndex
              );
            }
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [items, selectedIndex, onItemSelect, enableArrowNavigation]);

  // Scroll the selected item into view if needed
  useEffect(() => {
    if (!keyboardNav || selectedIndex < 0 || !listRef.current) return;
    const container = listRef.current;
    const selectedItem = container.querySelector(
      `[data-index="${selectedIndex}"]`
    ) as HTMLElement | null;
    if (selectedItem) {
      const extraMargin = 50;
      const containerScrollTop = container.scrollTop;
      const containerHeight = container.clientHeight;
      const itemTop = selectedItem.offsetTop;
      const itemBottom = itemTop + selectedItem.offsetHeight;
      if (itemTop < containerScrollTop + extraMargin) {
        container.scrollTo({ top: itemTop - extraMargin, behavior: "smooth" });
      } else if (
        itemBottom >
        containerScrollTop + containerHeight - extraMargin
      ) {
        container.scrollTo({
          top: itemBottom - containerHeight + extraMargin,
          behavior: "smooth",
        });
      }
    }
    setKeyboardNav(false);
  }, [selectedIndex, keyboardNav]);

  return (
    <div className={`relative w-full ${className}`}>
      <div
        ref={listRef}
        className={`h-full${
          displayScrollbar
            ? "[&::-webkit-scrollbar]:w-[8px] \
       [&::-webkit-scrollbar-track]:bg-white \
       [&::-webkit-scrollbar-thumb]:bg-gray-300 \
       [&::-webkit-scrollbar-thumb]:rounded-[4px]"
            : "scrollbar-hide"
        }`}
        // onScroll={handleScroll}
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#ccc #fff",
        }}
      >
        {items?.items?.map((item, index) => (
          <AnimatedItem
            key={index}
            delay={0.1}
            index={index}
            onMouseEnter={() => setSelectedIndex(index)}
            onClick={() => {
              setSelectedIndex(index);
              if (onItemSelect) {
                onItemSelect(item?.variant.product.productTitle ?? "", index);
              }
            }}
          >
            <div
              className={`p-2 border rounded-lg transition-colors ${
                selectedIndex === index
                  ? "bg-emerald-100 border-emerald-400"
                  : "bg-white border-gray-200"
              } ${itemClassName}`}
            >
              <div className="flex flex-row items-center justify-between gap-4">
                <div className="flex flex-row items-center gap-2">
                  <div className="relative">
                    <div className="absolute">
                      <CartBadge
                        badgeContent={item.quantity || 0}
                        color="primary"
                        overlap="circular"
                      />
                    </div>

                    <Image
                      width={200}
                      height={200}
                      className="object-cover rounded-lg size-20"
                      src={
                        item.customization.image ||
                        item.variant.product.imageUrl ||
                        "/images/no-image.png"
                      }
                      layout="intrinsic"
                      loading="lazy"
                      alt={
                        item.customization.productTitle ||
                        item.variant.product.productTitle ||
                        "Product Image"
                      }
                      sizes="(max-width: 768px) 100vw, 200px"
                    />
                  </div>

                  <div className="flex flex-col items-start gap-2">
                    <p className="m-0 text-xs text-black">
                      {item.customization.productTitle ||
                        item.variant.product.productTitle}
                    </p>
                    <p className="m-0 text-xs text-neutral-500">
                      {item.customization.type || item.variant.VariantTitle}
                    </p>
                  </div>
                </div>
                <p>
                  {formatCurrency(
                    (item?.totalDiscount || item?.variant.discountedPrice) ??
                      (item?.totalDiscount || item?.variant.price || 0)
                  )}
                </p>
              </div>
            </div>
          </AnimatedItem>
        ))}
      </div>
    </div>
  );
};

export default AnimatedList;
