import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const POST: RequestHandler = async ({ request, cookies }) => {
	const body = await request.json();

	const res = await fetch('https://bank-sampah-api.vercel.app/api/v1/sessions', {
		method: 'POST',
		headers: { 'Content-Type': 'application/json' },
		body: JSON.stringify(body)
	});

	const data = await res.json();

	if (res.ok && data.data?.accessToken) {
		cookies.set('token', data.data.accessToken, {
			httpOnly: true,
			path: '/',
			sameSite: 'lax',
			secure: process.env.NODE_ENV === 'production',
			maxAge: 15
		});
	}

	return json(data, { status: res.status });
};
