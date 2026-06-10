import adapter from '@sveltejs/adapter-vercel';

const config = {
	compilerOptions: {
		runes: true
	},
	kit: {
		adapter: adapter()
	}
};

export default config;
