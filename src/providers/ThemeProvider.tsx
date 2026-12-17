import { useRouter } from "@tanstack/react-router";
import { createContext, use } from "react";

import { setThemeServerFn } from "@/server/functions/theme";

import type { PropsWithChildren } from "react";
import type { Theme } from "@/server/functions/theme";

interface ThemeContext {
  theme: Theme;
  setTheme: (val: Theme) => void;
}

const ThemeContext = createContext<ThemeContext | null>(null);

/**
 * Global theme provider.
 */
const ThemeProvider = ({
  children,
  theme,
}: PropsWithChildren<{ theme: Theme }>) => {
  const router = useRouter();

  const setTheme = (val: Theme) => {
    // Flip the class right away instead of waiting on the round trip, then
    // persist the cookie and invalidate so SSR matches on the next load
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(val);

    setThemeServerFn({ data: val }).then(() => router.invalidate());
  };

  return <ThemeContext value={{ theme, setTheme }}>{children}</ThemeContext>;
};

export const useTheme = () => {
  const val = use(ThemeContext);

  if (!val) throw new Error("`useTheme` called outside of `<ThemeProvider />`");

  return val;
};

export default ThemeProvider;
