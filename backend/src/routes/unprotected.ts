import { Router, Response, Request } from "express";
import { products } from "../data/products";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../data/auth";
import { findUser, verifyPassword } from "../utils/loginUtils";

const router = Router();

router.get("/hello", (_req: any, res: Response) => {
  res.send("Hello World!");
});

router.get("/products", (_req: any, res: Response) => {
  res.json(products);
});

router.post("/login", async (req: Request, res: Response): Promise<void> => {
  const { username, password } = req.body;

  const user = findUser(username);
  if (!user) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const isValid = await verifyPassword(password, user.password);
  if (!isValid) {
    res.status(401).json({ error: "Invalid credentials" });
    return;
  }

  const token = jwt.sign(
    { username: user.username, role: user.role },
    JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.cookie("token", token, {
    httpOnly: true,
    secure: false, // Set to true in production with HTTPS
    maxAge: 3600000,
  });

  res.json({
    user: {
      username: user.username,
      role: user.role,
    },
  });
});

export default router;
