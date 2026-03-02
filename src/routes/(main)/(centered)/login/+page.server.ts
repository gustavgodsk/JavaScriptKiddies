import { createHash } from 'crypto';
import { redirect, fail } from '@sveltejs/kit';
import type { Actions } from './$types';
import { ADMIN_PASSWORD } from '$env/static/private';

const SECRET_ADMIN_HASH = createHash('sha256').update(ADMIN_PASSWORD).digest('hex');

export const actions: Actions = {
    default: async ({ request, cookies }) => {
        const data = await request.formData();
        const password = data.get('password');

        if (typeof password !== 'string' || !password) {
            return fail(400, { message: 'Password is required' });
        }

        const inputHash = createHash('sha256').update(password).digest('hex');

        if (inputHash === SECRET_ADMIN_HASH) {
            cookies.set('password', inputHash, {
                path: '/',
                httpOnly: true,
                sameSite: 'strict',
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24 * 7
            });

            throw redirect(303, '/admin');
        }

        return fail(401, { message: 'Invalid admin credentials' });
    }
};
