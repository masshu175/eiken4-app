import { createContext, useContext, useState, type ReactNode } from 'react';

const RUBY_STORAGE_KEY = 'eiken4_show_ruby_v1';

interface RubyContextValue {
  showRuby: boolean;
  toggleRuby: () => void;
  setShowRuby: (value: boolean) => void;
}

const RubyContext = createContext<RubyContextValue>({
  showRuby: true,
  toggleRuby: () => {},
  setShowRuby: () => {},
});

function loadInitialRubyPreference(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(RUBY_STORAGE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function RubyProvider({ children }: { children: ReactNode }) {
  const [showRuby, setShowRubyState] = useState<boolean>(loadInitialRubyPreference);

  const setShowRuby = (value: boolean) => {
    setShowRubyState(value);
    try {
      window.localStorage.setItem(RUBY_STORAGE_KEY, String(value));
    } catch {
      // ストレージ書き込み不可時はメモリ上の状態のみ更新
    }
  };

  const toggleRuby = () => {
    setShowRuby(!showRuby);
  };

  return (
    <RubyContext.Provider value={{ showRuby, toggleRuby, setShowRuby }}>
      {children}
    </RubyContext.Provider>
  );
}

export function useRuby(): RubyContextValue {
  return useContext(RubyContext);
}
