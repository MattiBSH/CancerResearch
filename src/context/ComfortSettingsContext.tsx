"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export type TextSize = "normal" | "large" | "xl";

export interface ComfortSettingsState {
  textSize: TextSize;
  eveningMode: boolean;
}

const DEFAULT_SETTINGS: ComfortSettingsState = {
  textSize: "normal",
  eveningMode: false,
};

const STORAGE_KEY = "mbc_atlas_comfort_v1";

function isTextSize(value: unknown): value is TextSize {
  return value === "normal" || value === "large" || value === "xl";
}

function parseComfortSettings(raw: string | null): ComfortSettingsState {
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return DEFAULT_SETTINGS;
    }
    const obj = parsed as Record<string, unknown>;
    return {
      textSize: isTextSize(obj.textSize) ? obj.textSize : DEFAULT_SETTINGS.textSize,
      eveningMode:
        typeof obj.eveningMode === "boolean"
          ? obj.eveningMode
          : DEFAULT_SETTINGS.eveningMode,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

interface ComfortSettingsContextValue {
  textSize: TextSize;
  eveningMode: boolean;
  hydrated: boolean;
  setTextSize: (size: TextSize) => void;
  setEveningMode: (enabled: boolean) => void;
  toggleEveningMode: () => void;
  resetComfortSettings: () => void;
}

const ComfortSettingsContext = createContext<ComfortSettingsContextValue | null>(
  null
);

export function ComfortSettingsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, setSettings] = useState<ComfortSettingsState>(DEFAULT_SETTINGS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setSettings(parseComfortSettings(stored));
      }
    } catch {
      // Ignore storage errors.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.textSize = settings.textSize;
    document.documentElement.dataset.theme = settings.eveningMode
      ? "evening"
      : "light";
  }, [hydrated, settings.textSize, settings.eveningMode]);

  const updateSettings = useCallback(
    (updater: (prev: ComfortSettingsState) => ComfortSettingsState) => {
      setSettings((prev) => {
        const next = updater(prev);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors.
        }
        return next;
      });
    },
    []
  );

  const setTextSize = useCallback(
    (size: TextSize) => {
      updateSettings((prev) => ({ ...prev, textSize: size }));
    },
    [updateSettings]
  );

  const setEveningMode = useCallback(
    (enabled: boolean) => {
      updateSettings((prev) => ({ ...prev, eveningMode: enabled }));
    },
    [updateSettings]
  );

  const toggleEveningMode = useCallback(() => {
    updateSettings((prev) => ({ ...prev, eveningMode: !prev.eveningMode }));
  }, [updateSettings]);

  const resetComfortSettings = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  return (
    <ComfortSettingsContext.Provider
      value={{
        textSize: settings.textSize,
        eveningMode: settings.eveningMode,
        hydrated,
        setTextSize,
        setEveningMode,
        toggleEveningMode,
        resetComfortSettings,
      }}
    >
      {children}
    </ComfortSettingsContext.Provider>
  );
}

export function useComfortSettings(): ComfortSettingsContextValue {
  const ctx = useContext(ComfortSettingsContext);
  if (!ctx) {
    throw new Error(
      "useComfortSettings must be used inside ComfortSettingsProvider"
    );
  }
  return ctx;
}
