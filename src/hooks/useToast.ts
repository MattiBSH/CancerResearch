"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UseToastReturn {
  visible: boolean;
  show: () => void;
}

export function useToast(duration = 2000): UseToastReturn {
  const [visible, setVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const show = useCallback(() => {
    setVisible(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setVisible(false);
    }, duration);
  }, [duration]);

  return { visible, show };
}
