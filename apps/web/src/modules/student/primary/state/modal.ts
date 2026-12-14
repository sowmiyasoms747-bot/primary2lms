import { create } from 'zustand';
import type { ReactNode } from 'react';

// The demo's single "interactive modal" (title + message + "Awesome!" button), as a store.
interface ModalState {
  open: boolean;
  title: string;
  body: ReactNode;
  show: (title: string, body: ReactNode) => void;
  close: () => void;
}

export const useModal = create<ModalState>((set) => ({
  open: false,
  title: '',
  body: '',
  show: (title, body) => set({ open: true, title, body }),
  close: () => set({ open: false }),
}));

export const showModal = (title: string, body: ReactNode) => useModal.getState().show(title, body);
