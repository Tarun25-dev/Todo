import { Router } from "express";
import bcrypt from "bcryptjs";
import Jwt  from "jsonwebtoken";
import User from "../models/User.js";
import auth from "../middleware/auth.js";

const router = Router();

const cookieOptions = {
    httpOnly: true, // Javascript cant read it
    sameSite: "lax" as const, // blocks cross-site sending
    secure: process.env.NODE_ENV === "production", // HTTPS only  in production
    maxAge: 24 * 60 * 60 * 1000, // 1 day same as the token
};

// POST /api/auth/register
router.post("/register", async (req, res) => {
    const { email, password } = req.body;

    if(typeof email !== "string" || !email.trim() || typeof password !== "string" || password.length < 6 ){
        res.status(400).json({ message: "Email and a password atleat 6 characters are required!"});
        return;
    }

    const existing = await User.findOne({ email: email.trim().toLowerCase() });

    if(existing){
        res.status(409).json({ message: "Email already registered! Please Log in"});
        return;
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashedPassword });
    
    res.status(201).json({ id: user._id.toString(), email: user.email});
});

// POST /api/auth/login
router.post("/login", async (req,res) => {
    const { email, password } = req.body;

    if (typeof email!== "string" || typeof password !== "string"){
        res.status(400).json({ message: "Email and password are required"});
        return;
    }

    const user = await User.findOne({ email: email.trim().toLowerCase() });
    const passwordMatches = user && (await bcrypt.compare(password, user.password));

    if(!user || !passwordMatches){
        res.status(401).json({ message: "Invalid email or password" });
        return;
    }

    const token = Jwt.sign(
        { userId: user._id.toString() },
        process.env.JWT_SECRET as string,
        { expiresIn: "1d"}
    );
    
    res.cookie("token", token, cookieOptions);
    res.json({ id: user._id.toString(), email: user.email });
});

// POST /api/auth/logout
router.post("/logout", (_req, res) => {
    res.clearCookie("token", { ...cookieOptions, maxAge: undefined });
    res.json({ message: "Logged out" });
});

// GET /api/auth/me (tells the frontend if the user is still logged in)
router.get("/me", auth, async (_req, res) => {
    const user = await User.findById(res.locals.userId);
    if(!user){
        res.status(401).json({ message: "User not found" });
        return;
    }
    res.json({ id: user._id.toString(), email: user.email });
});



export default router;