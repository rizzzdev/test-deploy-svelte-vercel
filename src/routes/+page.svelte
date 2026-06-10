<script lang="ts">
	import { goto } from '$app/navigation';
	import { toast } from '$lib/stores/toast';

	let { data } = $props();
	let loading = $state(false);

	async function handleLogout() {
		loading = true;
		try {
			const res = await fetch('/api/logout', { method: 'DELETE' });
			const result = await res.json();
			if (res.ok) {
				toast.show(result.message ?? 'Logout berhasil', 'success');
				goto('/login');
			} else {
				toast.show(result.message ?? 'Logout gagal', 'error');
			}
		} catch {
			toast.show('Terjadi kesalahan jaringan', 'error');
		} finally {
			loading = false;
		}
	}
</script>

<div class="flex min-h-screen flex-col items-center justify-center gap-6">
	<h1 class="text-2xl font-bold text-gray-900">Selamat Datang, {data.fullname}</h1>
	<button
		onclick={handleLogout}
		disabled={loading}
		class="rounded-lg bg-red-600 px-5 py-2 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-50 cursor-pointer"
	>
		{loading ? 'Keluar...' : 'Keluar'}
	</button>
</div>
