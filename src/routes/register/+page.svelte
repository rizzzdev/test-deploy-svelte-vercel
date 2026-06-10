<script lang="ts">
	import RegisterForm from '$lib/components/RegisterForm.svelte';
</script>

<div class="flex min-h-screen items-center justify-center bg-gray-50">
	<div class="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
		<h1 class="mb-6 text-xl font-bold text-gray-900">Daftar</h1>
		<RegisterForm />
		<p class="mt-4 text-center text-sm text-gray-600">
			Sudah punya akun?
			<a href="/login" class="text-blue-600 hover:underline">Masuk</a>
		</p>
	</div>
</div>
