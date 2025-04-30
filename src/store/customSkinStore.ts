import { create } from "zustand";

type CustomSkinStore = {
  customSkin: {
    image: File | null;
    position: [number, number, number];
    scale: [number, number, number];
    rotation: [number, number, number];
  };
  setCustomSkin: (skin: CustomSkinStore["customSkin"]) => void;
};

export const useCustomSkinStore = create<CustomSkinStore>((set) => ({
  customSkin: {
    image: null,
    position: [0, 0, 0],
    scale: [1, 1, 1],
    rotation: [0, 0, 0],
  },
  setCustomSkin: (skin) => set(() => ({ customSkin: skin })),
}));
