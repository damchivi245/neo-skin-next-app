"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import SwipeableTemporaryDrawer from "./sidebar";
import IconTextButton, { ButtonIconTextData } from "../ui/icon-text-button";
import CustomIconButton, { ButtonIconData } from "../ui/icon-button";
import { TextField } from "@mui/material";
import { Menu, SearchIcon } from "lucide-react";
import Login from "../Auth/Login";
import SubCart from "../Cart/SubCart";
import { cartBtn, userBtn } from "./navbar";
import SubUser from "../Auth/SubUser";
import { useSessionContext } from "@/context/sessionContext";

const searchBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "small",
  icon: <SearchIcon />,
};

const searchTextBtn: ButtonIconTextData = {
  trigger: "Search",
  btnColor: "inherit",
  btnSize: "small",
  variant: "text",
  icon: <SearchIcon />,
};

const menuBtn: ButtonIconData = {
  btnColor: "inherit",
  btnSize: "medium",
  icon: <Menu />,
};

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  // ... (rút gọn)
];

export function Navigate() {
  const { data: session } = useSessionContext();

  return (
    <NavigationMenu className="w-full text-white bg-gray-800">
      {/* Desktop Menu */}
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
            <ul className="grid w-full md:w-[95vw] gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <SwipeableTemporaryDrawer
            title="Search Product"
            trigger={<IconTextButton button={searchTextBtn} />}
            anchor="top"
          >
            <div className="flex items-center justify-between h-16 gap-1 mx-16">
              <TextField
                id="standard-textarea"
                label="Search"
                placeholder="Placeholder"
                variant="standard"
                className="w-full"
              />
              <CustomIconButton button={searchBtn} />
            </div>
          </SwipeableTemporaryDrawer>
        </NavigationMenuItem>
      </NavigationMenuList>

      {/* Mobile Menu */}
      <div className="flex items-center justify-between w-full gap-3 p-2 md:hidden">
        <h5>NeoSkin</h5>
        <div className="flex items-center justify-center gap-2">
          <SwipeableTemporaryDrawer
            title="My Account"
            trigger={<CustomIconButton button={userBtn} />}
            anchor="right"
          >
            <div className=" w-[80vw] md:w-[35vw] p-2">
              {session?.user ? <SubUser userData={session?.user} /> : <Login />}
            </div>
          </SwipeableTemporaryDrawer>

          <SwipeableTemporaryDrawer
            title="My Shopping Cart"
            trigger={<CustomIconButton button={cartBtn} badgeContent={2} />}
            anchor="right"
            badge={2}
          >
            <div className="w-[100vw] relative md:w-[35vw] h-screen flex flex-col">
              {/* Scrollable content */}
              <div className="flex-1 p-2 overflow-y-auto">
                <SubCart />
              </div>

              {/* Fixed bottom */}
              <div className="fixed bottom-0 w-full p-4 text-center text-white bg-black">
                This is bottom
              </div>
            </div>
          </SwipeableTemporaryDrawer>

          <SwipeableTemporaryDrawer
            title="Menu"
            trigger={<CustomIconButton button={menuBtn} />}
            anchor="left"
          >
            <div className="w-[80vw] md:w-[35vw]">
              <ul className="p-4 space-y-4">
                <li>
                  <Link href="/products">Create your own</Link>
                </li>
                <li>
                  <Link href="/collections">Collections</Link>
                </li>
                <li>
                  <Link href="/brands">Brands</Link>
                </li>
                {/* ...các link khác */}
              </ul>
            </div>
          </SwipeableTemporaryDrawer>
        </div>
      </div>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="text-sm leading-snug line-clamp-2 text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
