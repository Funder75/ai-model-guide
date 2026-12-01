/**
 * Ambient typings for Vite client globals and Vue SFCs.
 * Does not declare app domain types.
 */
/// <reference types="vite/client" />

declare module "*.vue" {
	import type { DefineComponent } from "vue";

	const component: DefineComponent<object, object, unknown>;
	export default component;
}
