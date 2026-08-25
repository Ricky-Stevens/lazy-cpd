"use client";

import { useTheme } from "@/hooks/use-theme";

/** Whether the resolved theme (after system-preference fallback) is dark. */
export function useDarkMode() {
	return useTheme().resolvedTheme === "dark";
}
