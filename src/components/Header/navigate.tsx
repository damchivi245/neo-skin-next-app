"use client";

import { useState } from "react";
import Link from "next/link";
import SwipeableTemporaryDrawer from "./sidebar";
import { SearchIcon } from "lucide-react";
import CustomIconButton, { ButtonIconData } from "../ui/icon-button";
import { TextField } from "@mui/material";
import IconTextButton, { ButtonIconTextData } from "../ui/icon-text-button";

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
export default function Navigate() {
  return (
    <nav className="bg-accent-foreground text-white">
      <div className="container mx-auto p-2">
        <ul className="flex justify-center items-center space-x-16">
          <NavItem title="Create your own" href="/" />
          <NavItem title="Cases" dropdown={true} />
          <NavItem title="Skins" href="/about" />
          <NavItem title="Contact" href="/contact" />
          <NavItem title="Contact" href="/contact" />
          <NavItem title="Contact" href="/contact" />
          <SwipeableTemporaryDrawer
            title="Search Product"
            trigger={<IconTextButton button={searchTextBtn} />}
            anchor="top"
          >
            <div className="mx-16 h-12 flex justify-between items-center gap-1">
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
        </ul>
      </div>
    </nav>
  );
}

function NavItem({
  title,
  href,
  dropdown,
}: {
  title: string;
  href?: string;
  dropdown?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li
      className="relative group flex justify-center items-center gap-2"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <Link href={href || "#"} className="px-4 py-2 hover:text-gray-300">
        {title}
      </Link>

      {dropdown && (
        <div
          className={`absolute left-0 mt-2 w-48 bg-white text-black shadow-lg rounded-md overflow-hidden transition-all duration-300 ${
            isOpen
              ? "opacity-100 visible translate-y-0"
              : "opacity-0 invisible translate-y-2"
          }`}
        >
          <DropdownItem href="/services/web-development">
            Web Development
          </DropdownItem>
          <DropdownItem href="/services/mobile-apps">Mobile Apps</DropdownItem>
          <DropdownItem href="/services/ui-ux">UI/UX Design</DropdownItem>
        </div>
      )}
    </li>
  );
}

function DropdownItem({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="block px-4 py-2 hover:text-secondary transition-colors"
    >
      {children}
    </Link>
  );
}
