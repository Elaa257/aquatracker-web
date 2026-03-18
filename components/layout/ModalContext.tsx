"use client";

import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useState,
} from "react";

type ModalContextType = {
  setIsEditProfileOpen: Dispatch<SetStateAction<boolean>>;
  isEditProfileOpen: boolean;
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);

  return (
    <ModalContext.Provider value={{ isEditProfileOpen, setIsEditProfileOpen }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModal must be used inside ModalProvider");
  }

  return context;
}
