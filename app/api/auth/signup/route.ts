import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { signToken } from '../../../lib/auth';
import { connectDB } from '../../../lib/mongoose';
import User from '../../../model/User';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password } = body;

        if (!name || !email || !password) {
            return NextResponse.json(
                { success: false, message: 'Name, email, and password are required' },
                { status: 400 }
            );
        }

        await connectDB();


        const existingUser = await User.findOne({ email }).lean();
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: 'User with this email already exists' },
                { status: 409 } // 409 Conflict
            );
        }

        // 4. Create the new user
        // We assume your User model has a pre('save') hook that hashes the password
        const newUser = await User.create({
            username: name,
            email,
            password,
        });

        // 5. Generate the JWT payload so they are logged in immediately
        const tokenPayload = {
            userId: newUser._id.toString(),
            email: newUser.email,
        };

        const token = await signToken(tokenPayload);

        // 6. Set the authentication cookie
        const cookieStore = cookies();

        // In Next.js 15+, cookies() is async, so awaiting it is correct.
        (await cookieStore).set({
            name: 'token',
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 60 * 60 * 2, // 2 hours
        });

        // 7. Return success
        return NextResponse.json(
            { success: true, message: 'User created and logged in successfully' },
            { status: 201 } // 201 Created
        );

    } catch (error) {
        console.error('Signup Error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}