import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

function decodeJwtPayload(token: string): Record<string, unknown> {
	const payload = token.split('.')[1];
	return JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8'));
}

export const DELETE: RequestHandler = async ({ cookies }) => {
	const token = cookies.get('token');

	if (!token) {
		return json({ message: 'Tidak ada sesi aktif' }, { status: 401 });
	}

	try {
		const payload = decodeJwtPayload(token);
		const sessionId = payload.sessionId as string;

		const res = await fetch(
			`https://bank-sampah-api.vercel.app/api/v1/sessions/${sessionId}`,
			{ method: 'DELETE', headers: { Authorization: `Bearer ${token}` } }
		);

		const data = await res.json();
		cookies.delete('token', { path: '/' });

		return json(data, { status: res.status });
	} catch {
		cookies.delete('token', { path: '/' });
		return json({ message: 'Logout berhasil' }, { status: 200 });
	}
};
