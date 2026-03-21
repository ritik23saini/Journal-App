import { NextResponse } from "next/server";
import { verifyToken } from "../../../lib/auth";
import { connectDB } from "../../../lib/mongoose";
import Journal from "../../../model/Journal";
import User from "../../../model/User";


export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await (params);

        await connectDB();
        const journal = await Journal.findById(id).populate({
            path: "authorId",
            model: User,
            select: "username image"
        }).lean(); if (!journal) {
            return NextResponse.json({ error: "Journal not found" }, { status: 404 });
        }
        console.log('journal:', journal);

        return NextResponse.json(journal, { status: 200 });
    } catch (error) {
        console.error('Error fetching journal:', error);
        return NextResponse.json({ error: "Failed to fetch journal" }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await (params);
        const user = await verifyToken();
        if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

        const body = await req.json();
        await connectDB();

        const updatedJournal = await Journal.findOneAndUpdate(
            { _id: id, authorId: user.userId },
            {
                title: body.title,
                content: body.content,
                visibility: body.visibility
            },
            { new: true }
        );

        if (!updatedJournal) {
            return NextResponse.json({ error: "Journal not found or unauthorized" }, { status: 404 });
        }

        return NextResponse.json(updatedJournal);
    } catch (error) {
        return NextResponse.json({ error: "Update failed" }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await (params);
        const user = await verifyToken();
        if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        await connectDB();
        const deletedJournal = await Journal.findOneAndDelete({ _id: id, authorId: user.userId });

        if (!deletedJournal) {
            return NextResponse.json({ message: 'Not found' }, { status: 404 });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json({ message: 'Server Error' }, { status: 500 });
    }
}