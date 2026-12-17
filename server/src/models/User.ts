import { Schema, Model, model } from "mongoose";

const userSchema = new Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true }
});

export default model("User", userSchema, "users"); //User modelName and users collection name.

