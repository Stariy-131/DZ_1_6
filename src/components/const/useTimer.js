import { create } from "zustand";

export const useTimer = create((set, get) => ({
  timer: 0,
  timeInterval: null,

  startTimer: () => {
    if (get().timeInterval) return;  // get() - позволяет получить текущее значение глобального состояния 

    const time = setInterval(() => {
      set((state) => ({ timer: state.timer + 1 }));
    }, 1000);

    set({ timeInterval: time });
  },

  stopTimer: () => {
    const time = get().timeInterval;
    if (time) clearInterval(time);

    set({ timer: 0, timeInterval: null });
  }
}));