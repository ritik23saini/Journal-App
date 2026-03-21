import { jwtVerify } from 'jose';
import { NextResponse, type NextRequest } from 'next/server';

export async function proxy(req: NextRequest) {
    console.log('in middleware');

    const path = req.nextUrl.pathname;
    console.log('Requested path:', path);
    const token = req.cookies.get('token')?.value;

    if (!token) {
        if (path.startsWith('/view/')) {
            return NextResponse.next();
        }
        console.log('No token found, redirecting to login');
        return NextResponse.redirect(new URL('/login', req.url));
    }

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET);
        await jwtVerify(token, secret);
        return NextResponse.next();

    } catch (error) {
        const response = NextResponse.redirect(new URL('/login', req.url));
        response.cookies.delete('token'); //clear the bad cookie.
        return response;
    }
}

export const config = {
    matcher: [
        '/((?!api|login|signup|view|_next/static|_next/image|favicon.ico|$).*)',
    ],
}; 