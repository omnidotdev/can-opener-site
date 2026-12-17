import { createServerFn } from "@tanstack/react-start";
import { getCookie, setCookie } from "@tanstack/react-start/server";

const storageKey = "_preferred-theme";

export type Theme = "light" | "dark";

const isTheme = (value: unknown): value is Theme =>
  value === "light" || value === "dark";

/**
 * Read the preferred theme from its cookie. Dark is the default
 */
export const getThemeServerFn = createServerFn().handler(async () => {
  const stored = getCookie(storageKey);

  return isTheme(stored) ? stored : "dark";
});

/**
 * Persist the preferred theme in a cookie so SSR renders it on the next load
 */
export const setThemeServerFn = createServerFn({ method: "POST" })
  .inputValidator((data: unknown): Theme => {
    if (!isTheme(data)) throw new Error("Invalid theme");

    return data;
  })
  .handler(async ({ data }) =>
    setCookie(storageKey, data, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    }),
  );
