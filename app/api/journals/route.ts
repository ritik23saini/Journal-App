import { NextResponse } from 'next/server';
import { verifyToken } from '../../lib/auth';
import { connectDB } from '../../lib/mongoose';
import Journal from '../../model/Journal';

export async function GET(req: Request) {
    try {
        const payload = await verifyToken();
        if (!payload) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }
        await connectDB();
        const journals = await Journal.find().lean();
        if (!journals) {
            return NextResponse.json(
                { success: false, message: 'Not journal created by you ' },
                { status: 401 }
            );
        }

        return NextResponse.json({ success: true, journals });

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {

        const payload = await verifyToken();
        if (!payload) {
            return NextResponse.json(
                { success: false, message: 'Unauthorized' },
                { status: 401 }
            );
        }

        const { title, content, visibility, } = await req.json();
        const authorId = payload.userId;
        await connectDB();
        const journals = await Journal.create({ title, content, visibility, authorId });
        if (!journals) {
            return NextResponse.json(
                { success: false, message: 'Not journal created by you ' },
                { status: 401 }
            );
        }

        return NextResponse.json({ success: true, message: 'New Journal created!' }); 

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { success: false, message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}