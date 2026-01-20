import { Router, Response } from "express";
import { AuthRequest } from "../middleware/auth";
import { users } from "../data/users";

const router = Router();

router.post("/add-to-cart", (req: AuthRequest, res: Response): void => {
    const { productId } = req.body;
    const username = req.user?.username;

    if (!username) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }

    const user = users.find((u) => u.username === username);
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }

    user.cart.push(productId);

    res.json({ message: "Product added to cart", cart: user.cart });
});

router.get("/cart", (req: AuthRequest, res: Response): void => {
    const username = req.user?.username;

    if (!username) {
        res.status(401).json({ message: "Unauthorized" });
        return;
    }

    const user = users.find((u) => u.username === username);
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }

    // Aggregate items by quantity
    const cartWithQuantity = user.cart.reduce((acc: any[], productId: number) => {
        const existingItem = acc.find((item) => item.productId === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            acc.push({ productId, quantity: 1 });
        }
        return acc;
    }, []);

    res.json({ cart: cartWithQuantity });
});

export default router;
