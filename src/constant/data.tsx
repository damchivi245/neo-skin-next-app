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
    id: "11111111",
    name: "Tattoo Girl",
    imageUrl: "/images/tatoo.jpg",
    price: 120000,
    productId: "896552",
  },
  {
    id: "2222222",
    name: "White hair girl",
    imageUrl: "/images/white-hair-girl.jpg",
    price: 150000,
    productId: "224464",
  },
  {
    id: "33333333",
    name: "Demon girl",
    imageUrl: "/images/demon-girl.jpg",
    price: 135000,
    productId: "58542",
  },
  {
    id: "44444444",
    name: "Evil girl",
    imageUrl: "/images/evil-nun.jpg",
    price: 110000,
    productId: "125825",
  },
];
