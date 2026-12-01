/**
 * Boots the Vue app: registers Nuxt UI and mounts the thin App shell.
 * Does not own Guide / Price vs rank state or feature UI.
 */
import ui from "@nuxt/ui/vue-plugin";
import { createApp } from "vue";
import App from "./App.vue";
import "./main.css";

const app = createApp(App);
app.use(ui);
app.mount("#app");
