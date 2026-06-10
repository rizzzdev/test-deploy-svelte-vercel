import { writable } from 'svelte/store';

export type ToastType = 'success' | 'error';

export interface ToastItem {
	id: string;
	message: string;
	type: ToastType;
}

function createToastStore() {
	const { subscribe, update } = writable<ToastItem[]>([]);

	function show(message: string, type: ToastType) {
		const id = crypto.randomUUID();
		update((items) => [...items, { id, message, type }]);
		setTimeout(() => dismiss(id), 4000);
	}

	function dismiss(id: string) {
		update((items) => items.filter((t) => t.id !== id));
	}

	return { subscribe, show, dismiss };
}

export const toast = createToastStore();
