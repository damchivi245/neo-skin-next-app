"use client";

import * as React from "react";
import Link from "next/link";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import SearchDrawer from "./SearchDrawer";
import MenuDrawer from "./MenuDrawer";
import ListItem from "./ListItem";
import UserDrawer from "../Navbar/UserDrawer";
import CartDrawer from "../Navbar/CartDrawer";
import NavLogo from "../Navbar/NavLogo";

const navItems = [
  {
    label: "Skins",
    items: [
      {
        title: "Laptop Skins",
        href: "/products",
        description: "Protect & personalize your laptop",
      },
      {
        title: "Console Skins",
        href: "/products",
        description: "Style your PlayStation, Xbox",
      },
      {
        title: "Phone Skins",
        href: "/products",
        description: "Customize your phone look",
      },
    ],
  },
  {
    label: "Collections",
    items: [
      {
        title: "New Arrivals",
        href: "/products",
        description: "Latest products",
      },
      {
        title: "Best Sellers",
        href: "/products",
        description: "Most popular items",
      },
      {
        title: "Sale",
        href: "/products",
        description: "Discounted products",
      },
    ],
  },
  {
    label: "Brands",
    items: [
      {
        title: "Apple",
        href: "/products",
        description: "Explore Apple products",
      },
      {
        title: "Samsung",
        href: "/products",
        description: "Explore Samsung products",
      },
      {
        title: "Razer",
        href: "/products",
        description: "Gaming skins and gear",
      },
    ],
  },
  {
    label: "Accessories",
    items: [
      {
        title: "Mousepads",
        href: "/products",
        description: "Smooth & durable mousepads",
      },
      {
        title: "Keycaps",
        href: "/products",
        description: "Customize your keyboard",
      },
      {
        title: "Cables",
        href: "/products",
        description: "Premium charging & data cables",
      },
    ],
  },
  {
    label: "Support",
    items: [
      {
        title: "Contact Us",
        href: "/products",
        description: "Reach out for help",
      },
      {
        title: "FAQ",
        href: "/products",
        description: "Common questions answered",
      },
      {
        title: "Order Tracking",
        href: "/products",
        description: "Track your package",
      },
    ],
  },
  {
    label: "About us",
    items: [
      {
        title: "Contact Us",
        href: "/products",
        description: "Reach out for help",
      },
      {
        title: "FAQ",
        href: "/products",
        description: "Common questions answered",
      },
      {
        title: "Order Tracking",
        href: "/products",
        description: "Track your package",
      },
    ],
  },
];

export function Navigate() {
  return (
    <NavigationMenu className="w-full text-white bg-zinc-800">
      {/* Desktop */}
      <NavigationMenuList className="items-center justify-between hidden w-full px-8 md:flex">
        <NavigationMenuItem>
          <Link href="/products/custom-product" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Create your own
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        {navItems.map((group) => (
          <NavigationMenuItem key={group.label}>
            <NavigationMenuTrigger>{group.label}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid justify-between w-full gap-3 p-4 md:w-[95vw] md:grid-cols-2 lg:grid-cols-3">
                {group.items.map((item) => (
                  <ListItem
                    key={item.title}
                    title={item.title}
                    href={item.href}
                  >
                    {item.description}
                  </ListItem>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}

        <NavigationMenuItem>
          <SearchDrawer />
        </NavigationMenuItem>
      </NavigationMenuList>

      {/* Mobile */}
      <div className="flex items-center justify-between w-full gap-3 p-2 md:hidden">
        <NavLogo />
        <div className="flex items-center gap-2">
          <SearchDrawer />
          <UserDrawer />
          <CartDrawer />
          <MenuDrawer />
        </div>
      </div>
    </NavigationMenu>
  );
}
