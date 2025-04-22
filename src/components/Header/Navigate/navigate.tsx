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
import { useUserStore } from "@/store/userStore";
import SearchDrawer from "./SearchDrawer"; // Đã tách ra trước đó
import MenuDrawer from "./MenuDrawer"; // Đã tách ra trước đó
import ListItem from "./ListItem";
import UserDrawer from "../Navbar/UserDrawer";
import CartDrawer from "../Navbar/CartDrawer";

const components = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description: "A modal dialog that interrupts the user.",
  },
  // thêm các item khác
];

export function Navigate() {
  const { user, fetchUserById } = useUserStore();

  React.useEffect(() => {
    if (user) {
      fetchUserById();
    }
  }, [user, fetchUserById]);

  return (
    <NavigationMenu className="w-full text-white bg-gray-800">
      {/* Desktop */}
      <NavigationMenuList className="hidden md:flex">
        <NavigationMenuItem>
          <Link href="/products" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Create your own
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuTrigger>Skins</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-full gap-3 p-4 md:w-[95vw] md:grid-cols-2 lg:grid-cols-3">
              {components.map((item) => (
                <ListItem key={item.title} title={item.title} href={item.href}>
                  {item.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <SearchDrawer />
        </NavigationMenuItem>
      </NavigationMenuList>

      {/* Mobile */}
      <div className="flex items-center justify-between w-full gap-3 p-2 md:hidden">
        <h5>NeoSkin</h5>
        <div className="flex items-center gap-2">
          <UserDrawer />
          <CartDrawer />
          <MenuDrawer />
        </div>
      </div>
    </NavigationMenu>
  );
}
