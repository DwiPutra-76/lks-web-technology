import { ref, watch, onUnmounted } from "vue";

const EXPIRED_STATE = {
  hour: "00",
  minute: "00",
  second: "00",
  isExpired: true,
};

/**
 * useCountdown
 *
 * Mengembalikan sisa waktu menuju due date tertentu.
 * Countdown otomatis update tiap 1 detik.
 *
 * Accepted input (dueDate):
 * - Date
 * - ISO date string
 * - Unix timestamp (milliseconds)
 * - ref/reactive dari salah satu tipe di atas (boleh berubah-ubah)
 *
 * Options:
 * - onTimeout: Callback dipanggil sekali saat countdown mencapai nol.
 *
 * Return (reactive object):
 * {
 *   hour: "00",
 *   minute: "00",
 *   second: "00",
 *   isExpired: true,
 * }
 *
 * Contoh:
 * const { hour, minute, second, isExpired } = useCountdown(
 *   "2026-07-20T18:00:00",
 *   {
 *     onTimeout: () => {
 *       console.log("Countdown finished");
 *     },
 *   }
 * );
 *
 * // di template: {{ hour }}:{{ minute }}:{{ second }}
 */

export function useCountdown(dueDate, options) {
  const hour = ref(EXPIRED_STATE.hour);
  const minute = ref(EXPIRED_STATE.minute);
  const second = ref(EXPIRED_STATE.second);
  const isExpired = ref(EXPIRED_STATE.isExpired);

  let timeoutCalled = false;
  let intervalId = null;

  const applyState = (state) => {
    hour.value = state.hour;
    minute.value = state.minute;
    second.value = state.second;
    isExpired.value = state.isExpired;
  };

  const clear = () => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };

  const start = (rawDueDate) => {
    clear();

    const target = new Date(
      // Dukung dueDate berupa ref/reactive maupun nilai biasa
      rawDueDate && typeof rawDueDate === "object" && "value" in rawDueDate
        ? rawDueDate.value
        : rawDueDate
    );

    if (Number.isNaN(target.getTime())) {
      throw new Error("Invalid due date");
    }

    timeoutCalled = false;

    const update = () => {
      const diff = target.getTime() - Date.now();

      if (diff <= 0) {
        applyState(EXPIRED_STATE);

        if (!timeoutCalled) {
          timeoutCalled = true;
          options?.onTimeout?.();
        }

        return true;
      }

      const totalSeconds = Math.floor(diff / 1000);

      applyState({
        hour: String(Math.floor(totalSeconds / 3600)).padStart(2, "0"),
        minute: String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0"),
        second: String(totalSeconds % 60).padStart(2, "0"),
        isExpired: false,
      });

      return false;
    };

    if (update()) {
      return;
    }

    intervalId = setInterval(() => {
      if (update()) {
        clear();
      }
    }, 1000);
  };

  // Jalankan pertama kali
  start(dueDate);

  // Jika dueDate adalah ref/reactive, restart countdown saat nilainya berubah
  if (dueDate && typeof dueDate === "object" && "value" in dueDate) {
    watch(dueDate, (newVal) => start(newVal));
  }

  onUnmounted(() => {
    clear();
  });

  return {
    hour,
    minute,
    second,
    isExpired,
  };
}