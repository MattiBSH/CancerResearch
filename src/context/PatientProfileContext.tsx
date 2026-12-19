"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

export interface PatientProfileState {
  subtype: string;
  biomarkers: string[];
  checked: Record<string, boolean>;
  notes: string;
}

const DEFAULT_PROFILE: PatientProfileState = {
  subtype: "",
  biomarkers: [],
  checked: {},
  notes: "",
};

const STORAGE_KEY = "mbc_atlas_visit_brief_v2";
const LEGACY_KEY = "mbc_atlas_checklist_v1";

function parseProfile(raw: string | null): PatientProfileState {
  if (!raw) return DEFAULT_PROFILE;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return DEFAULT_PROFILE;
    }
    const obj = parsed as Partial<PatientProfileState>;
    const safeChecked =
      obj.checked && typeof obj.checked === "object" && !Array.isArray(obj.checked)
        ? (obj.checked as Record<string, boolean>)
        : {};
    const safeBiomarkers = Array.isArray(obj.biomarkers)
      ? obj.biomarkers.filter((b): b is string => typeof b === "string")
      : [];
    return {
      subtype: typeof obj.subtype === "string" ? obj.subtype : "",
      biomarkers: safeBiomarkers,
      checked: safeChecked,
      notes: typeof obj.notes === "string" ? obj.notes : "",
    };
  } catch {
    return DEFAULT_PROFILE;
  }
}

interface ProfileContextValue {
  profile: PatientProfileState;
  hydrated: boolean;
  updateProfile: (patch: Partial<PatientProfileState>) => void;
  toggleBiomarker: (marker: string) => void;
  toggleChecklistItem: (id: string) => void;
  addBiomarkers: (markers: string[]) => void;
  resetProfile: () => void;
}

const PatientProfileContext = createContext<ProfileContextValue | null>(null);

export function PatientProfileProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [profile, setProfile] = useState<PatientProfileState>(DEFAULT_PROFILE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const current = localStorage.getItem(STORAGE_KEY);
      if (current) {
        setProfile(parseProfile(current));
      } else {
        const legacy = localStorage.getItem(LEGACY_KEY);
        if (legacy) {
          const parsedLegacy = JSON.parse(legacy);
          if (
            parsedLegacy &&
            typeof parsedLegacy === "object" &&
            !Array.isArray(parsedLegacy)
          ) {
            setProfile({
              ...DEFAULT_PROFILE,
              checked: parsedLegacy as Record<string, boolean>,
            });
          }
        }
      }
    } catch {
      // Ignore storage errors.
    }
    setHydrated(true);
  }, []);

  const persist = useCallback((next: PatientProfileState) => {
    setProfile(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors.
    }
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<PatientProfileState>) => {
      setProfile((prev) => {
        const next = { ...prev, ...patch };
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

  const toggleBiomarker = useCallback((marker: string) => {
    setProfile((prev) => {
      const exists = prev.biomarkers.includes(marker);
      const next = {
        ...prev,
        biomarkers: exists
          ? prev.biomarkers.filter((m) => m !== marker)
          : [...prev.biomarkers, marker],
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const addBiomarkers = useCallback((markers: string[]) => {
    setProfile((prev) => {
      const merged = Array.from(new Set([...prev.biomarkers, ...markers]));
      const next = { ...prev, biomarkers: merged };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const toggleChecklistItem = useCallback((id: string) => {
    setProfile((prev) => {
      const next = {
        ...prev,
        checked: { ...prev.checked, [id]: !prev.checked[id] },
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage errors.
      }
      return next;
    });
  }, []);

  const resetProfile = useCallback(() => {
    persist(DEFAULT_PROFILE);
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LEGACY_KEY);
    } catch {
      // Ignore storage errors.
    }
  }, [persist]);

  return (
    <PatientProfileContext.Provider
      value={{
        profile,
        hydrated,
        updateProfile,
        toggleBiomarker,
        toggleChecklistItem,
        addBiomarkers,
        resetProfile,
      }}
    >
      {children}
    </PatientProfileContext.Provider>
  );
}

export function usePatientProfile() {
  const ctx = useContext(PatientProfileContext);
  if (!ctx) {
    throw new Error("usePatientProfile must be used inside PatientProfileProvider");
  }
  return ctx;
}
