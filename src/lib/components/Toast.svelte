<script lang="ts">
	import { toast } from '$lib/stores/toast';
</script>

<div class="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
	{#each $toast as item (item.id)}
		<div
			class="flex items-center gap-3 rounded-lg px-4 py-3 text-white shadow-lg min-w-64 max-w-sm pointer-events-auto {item.type === 'success' ? 'bg-green-600' : 'bg-red-600'}"
		>
			<span class="flex-1 text-sm">{item.message}</span>
			<button
				onclick={() => toast.dismiss(item.id)}
				class="ml-2 text-white/80 hover:text-white font-bold text-lg leading-none cursor-pointer"
			>×</button>
		</div>
	{/each}
</div>
