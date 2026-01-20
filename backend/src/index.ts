import cors from "cors";
import express from "express";
import cookieParser from "cookie-parser";
import unprotectedRoutes from "./routes/unprotected";

const app = express();
const PORT = 8000;

app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"],
    credentials: true,
  })
);

// Unprotected routes
app.use(unprotectedRoutes);

// Protected routes
import cartRoutes from "./routes/cart";
import { authenticate } from "./middleware/auth";
app.use(authenticate, cartRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});