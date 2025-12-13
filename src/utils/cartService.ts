import type { Product } from "../models/Product";

export const getCartTotal = () => {
    const cart = getCart();
    return cart.reduce((sum, item) => 
        sum + item.price * (item.quantity || 1)
    , 0);
};

export const updateCartBadge = () => {
    const badge = document.getElementById("cart-count");
    if (!badge) return;

    const cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");

    const total = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    badge.textContent = total.toString();
}

export const getCart = (): Product[] => {
    const stored = localStorage.getItem("cart");
    try {
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
    
};

export const removeFromCart = (index: number) => {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    updateCartBadge();
}

export const saveCart = (cart: Product[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
}

export const addToCart =  (product: Product) => {

    const cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find(p => p.name === product.name);

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(cart);
    updateCartBadge();
}