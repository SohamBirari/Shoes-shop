import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import "./main.css";


import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/styles/glass.css";

createApp(App).use(router).mount("#app");
