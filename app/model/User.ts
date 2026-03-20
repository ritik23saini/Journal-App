import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        image: {
            type: String,
            default: "/user.png",
        },
    },
    { timestamps: true }
);

userSchema.pre("save", async function (next: any) {
    if (!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (incomingPassword: string) {
    return bcrypt.compare(incomingPassword, this.password);
}


export default mongoose.models.user || mongoose.model("user", userSchema);