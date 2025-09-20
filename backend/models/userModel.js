import mongoose from "mongoose";

const user = new mongoose.Schema({
    sender: {
        type: String,
        required: true,
        enum: ["user"]
    },
    text: {
        type: String,
        required: true
    },

    timestamp: {
        type: Date,
        default: Date.now
    }
})
const User = mongoose.model("User", user)
export default User;