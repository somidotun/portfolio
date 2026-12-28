import { create } from "zustand";

type MenuStore = {
  isToggled: boolean;
  toggle: () => void;
  setToggled: (value: boolean) => void;
};

export const useMenuStore = create<MenuStore>((set) => ({
  isToggled: false,
  toggle: () => set((state) => ({ isToggled: !state.isToggled })),
  setToggled: (value) => set({ isToggled: value }),
}));
