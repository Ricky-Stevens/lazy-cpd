"use client";

import { useTheme as useNextTheme } from "next-themes";

export type Theme = "system" | "light" | "dark";

/** Thin wrapper around next-themes with this app's narrower Theme type. */
export function useTheme() {
	const { theme, setTheme, resolvedTheme } = useNextTheme();
	return {
		theme: (theme as Theme) ?? "system",
		resolvedTheme: (resolvedTheme as "light" | "dark") ?? "light",
		setTheme: (t: Theme) => setTheme(t),
	};
}
