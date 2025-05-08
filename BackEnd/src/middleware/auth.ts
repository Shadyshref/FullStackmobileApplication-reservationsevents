import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config(); 
const authMiddleWare = async (req: any, res: any, next: any) => {
  const token = req.headers.token as string;

  if (!token) {
    return res.json({
      success: false,
      message: "Not Authorized. Please log in again.",
    }); 
  }

  try {
    const secretKey = process.env.JWT_SECRET;
    if (!secretKey) {
      throw new Error("JWT_SECRET is not defined");
    }

    const decodedToken = jwt.verify(token, secretKey);

    if (typeof decodedToken === "string") {
      return res.json({
        success: false,
        message: "Invalid token format",
      });
    }

    req.user = { userId: (decodedToken as JwtPayload).id };
    next();
  } catch (error) {
    console.log(error);
    return res.json({
      success: false,
      message: "Invalid token or session expired",
    });
  }
};

  export default authMiddleWare;
  
