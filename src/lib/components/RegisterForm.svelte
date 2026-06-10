<script lang="ts">
	import { toast } from '$lib/stores/toast';

	let fullname = $state('');
	let username = $state('');
	let password = $state('');
	let loading = $state(false);

	async function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		loading = true;
		try {
			const res = await fetch('https://bank-sampah-api.vercel.app/api/v1/admins', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ fullname, username, password })
			});
			const data = await res.json();
			if (res.ok) {
				toast.show(data.message ?? 'Registrasi berhasil', 'success');
				fullname = '';
				username = '';
				password = '';
			} else {
				toast.show(data.message ?? 'Registrasi gagal', 'error');
			}
		} catch {
			toast.show('Terjadi kesalahan jaringan', 'error');
		} finally {
			loading = false;
		}
	}
</script>

<form onsubmit={handleSubmit} class="flex flex-col gap-4">
	<div class="flex flex-col gap-1">
		<label for="fullname" class="text-sm font-medium text-gray-700">Nama Lengkap</label>
		<input
			id="fullname"
			type="text"
			bind:value={fullname}
			required
			class="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
			placeholder="Masukkan nama lengkap"
		/>
	</div>
	<div class="flex flex-col gap-1">
		<label for="reg-username" class="text-sm font-medium text-gray-700">Username</label>
		<input
			id="reg-username"
			type="text"
			bind:value={username}
			required
			class="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
			placeholder="Masukkan username"
		/>
	</div>
	<div class="flex flex-col gap-1">
		<label for="reg-password" class="text-sm font-medium text-gray-700">Password</label>
		<input
			id="reg-password"
			type="password"
			bind:value={password}
			required
			class="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
			placeholder="Masukkan password"
		/>
	</div>
	<button
		type="submit"
		disabled={loading}
		class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
	>
		{loading ? 'Mendaftar...' : 'Daftar'}
	</button>
</form>
