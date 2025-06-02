import { v4 as uuidv4 } from "uuid"; // Cần cài: npm i uuid

export type ModelType = "iPhone" | "Macbook";

export type BackImage = {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  productId: string;
};

export const backImages: BackImage[] = [
  {
    id: uuidv4(),
    name: "Tattoo Girl",
    imageUrl: "/images/tatoo.jpg",
    price: 120,
    productId: "896552",
  },
  {
    id: uuidv4(),
    name: "White hair girl",
    imageUrl: "/images/white-hair-girl.jpg",
    price: 150,
    productId: "224464",
  },
  {
    id: uuidv4(),
    name: "Demon girl",
    imageUrl: "/images/demon-girl.jpg",
    price: 135,
    productId: "58542",
  },
  {
    id: uuidv4(),
    name: "Evil girl",
    imageUrl: "/images/evil-nun.jpg",
    price: 110,
    productId: "125825",
  },
];

export const roleRules = {
  admin: {
    deny: ["/", "/checkout", "/checkout/:path*"],
    redirectTo: "/admin",
  },
  user: {
    deny: ["/admin/:path*", "/admin"],
    redirectTo: "/",
  },
  guest: {
    // allow: ["/", "/account", "/account/:path*"],
    deny: [
      "/admin",
      "/admin/:path*",
      "/checkout",
      "/checkout/:path*",
      "/account/address",
    ],
    redirectTo: "/account",
  },
};
