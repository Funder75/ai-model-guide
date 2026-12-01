/**
 * Vite entry for the static SPA: Vue plugin, Nuxt UI (no vue-router), and GitHub Pages base.
 * Does not own app routes, feature UI, or deploy workflows.
 */

import type { NuxtUIOptions } from "@nuxt/ui/vite";
import ui from "@nuxt/ui/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

type UiColors = NonNullable<NonNullable<NuxtUIOptions["ui"]>["colors"]>;

/** clay + parchment ramps live in src/main.css — Nuxt UI types only list default neutrals */
const parchmentColors = {
	primary: "clay",
	neutral: "parchment",
} as unknown as UiColors;

export default defineConfig({
	base: "/ai-model-guide/",
	plugins: [
		vue(),
		ui({
			router: false,
			ui: {
				colors: parchmentColors,
			},
		}),
	],
});
