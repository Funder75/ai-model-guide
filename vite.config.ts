/**
 * Vite entry for the static SPA: Vue plugin, Nuxt UI (no vue-router), and GitHub Pages base.
 * Does not own app routes, feature UI, or deploy workflows.
 */
import ui from "@nuxt/ui/vite";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

export default defineConfig({
	base: "/ai-model-guide/",
	plugins: [
		vue(),
		ui({
			router: false,
		}),
	],
});
