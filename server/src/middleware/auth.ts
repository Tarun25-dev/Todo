import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export default function auth(req: Request, res: Response, next: NextFunction){
    
    const token = req.cookies.token;

    if(!token){
        res.status(401).json({ message: "Not authenticated" });
        return;
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string; };
        res.locals.userId = payload.userId;
        next();
    } catch {
        res.status(401).json({ message: "Invalid or expired token" });
    }
}

// const payload = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string; }; we are saying that payload contains userId thats what we need to tell to typescript along with its type string.
// after login we created jwt and later we need to verify it.
// now payload.userId contains users id and express provides res.locals to share data between middleware and route handlers during one request.
// We are storing verified userId there