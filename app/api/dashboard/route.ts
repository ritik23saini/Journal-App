import { NextResponse } from "next/server";
import Journal from "../../model/Journal";
import { connectDB } from "../../lib/mongoose";

export async function GET() {
    try {

        await connectDB();
        const entries = await Journal.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, entries });
    }
    catch (error) {
        console.log('Error fetching journal entries:', error);
        return NextResponse.json(
            { message: 'Internal Server Error' },
            { status: 500 }
        );
    }
}