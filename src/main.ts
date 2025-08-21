import { mount } from 'svelte';
import "./app.css";
import App from "./App.svelte";
import type * as tauriApp from '@tauri-apps/api/app';

declare global {
	interface Window {
		__TAURI__: {
			app?: typeof tauriApp;
		};
	}
}

const targetElement = document.getElementById("app");
if (!targetElement) {
	throw new Error("Element with id 'app' not found");
}

const app = mount(App, { target: targetElement });

export default app;