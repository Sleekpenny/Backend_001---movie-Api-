import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

const authMiddleware = async (req, res, next) => {
  console.log("Reach the auth Middleware");

  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.cookies?.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({
        status: "Failed",
        error:" token expired or user not sign in"
    })
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
        where:{id: decode.id}
    })

    if (!user) {
        return res.status(401).json({
            error: "user no longer exits"
        })
    }

    req.user = user;
    next();
  } catch (e) {
    console.error(e.message)
    return res.status(401).json({ error: "Not authorized, token failed"})
  }
};

export default authMiddleware;
