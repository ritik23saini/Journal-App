import { NextResponse } from 'next/server';
import { connectDB } from '../../lib/mongoose';
import { verifyToken } from '../../lib/auth';
import Journal from '../../model/Journal';

export async function GET() {
    try {
        const user = await verifyToken();
        if (!user) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }
        
        await connectDB();

        const journals = await Journal.find({ authorId: user.userId })
            .sort({ createdAt: -1 })
            .lean();

        return NextResponse.json(journals);
    } catch (error) {
        console.error("Dashboard Fetch Error:", error);
        return NextResponse.json({ message: 'Server Error' }, { status: 500 });
    }
}