import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true, unique: true },
        visibility: { type: String, required: true, enum: ['public', 'private'], default: 'private' },
        authorId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    },
    { timestamps: true }
);


export default mongoose.models.journal || mongoose.model("journal", journalSchema);