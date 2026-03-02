import { error, redirect, type Handle } from '@sveltejs/kit';
import { ADMIN_PASSWORD } from '$env/static/private';
import { createHash } from 'crypto';

const ADMIN_PASSWORD_HASH = createHash('sha256').update(ADMIN_PASSWORD).digest('hex');

export const handle: Handle = async ({ event, resolve }) => {
    const { url, cookies } = event;

    if (url.pathname.startsWith('/api/admin') || url.pathname.startsWith('/admin')) {
        if (url.pathname === '/login') {
            return await resolve(event);
        }

        const passwordCookie = cookies.get('password');
        const isAuthorized = verifySession(passwordCookie);

        if (!isAuthorized) {
            if (url.pathname.startsWith('/api/')) {
                error(401, 'Unauthorized: Admin access required');
            }

            throw redirect(303, '/login');
        }
    }

    return await resolve(event);
};

function verifySession(passwordHashInCookie: string | undefined) {
    if (!passwordHashInCookie) return false;

    return passwordHashInCookie === ADMIN_PASSWORD_HASH;
}
