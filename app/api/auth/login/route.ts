import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { signToken } from '../../../lib/auth';
import { connectDB } from '../../../lib/mongoose';
import User from '../../../model/User';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password } = body;

        connectDB();
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                { success: false, message: 'Invalid credentials' },
                { status: 401 }
            );
        }

        const correctPassword = await user.comparePassword(password);
        if (!correctPassword) {
            return NextResponse.json(
                { success: false, message: 'Invalid credentials' },
                { status: 401 }
            );
        }

        const tokenPayload = {
            userId: user._id.toString(),
            email: user.email,
        };


        const token = await signToken(tokenPayload);

        const cookieStore = cookies();

        (await cookieStore).set({
            name: 'token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 2,
        });

        return NextResponse.json({ success: true, message: 'Logged in successfully' });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}