import type { Product } from "../models/Product";
import { saveCart } from "../products";

const cartContainer = document.getElementById("cart") as HTMLDivElement;

const getCart = (): Product[] => {
    const stored = localStorage.getItem("cart");
    try {
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
    
};

const removeFromCart = (index: number) => {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
    renderCart();
}

const renderCart = () => {

    if(!cartContainer) return;

    const cart = getCart();

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
    cartContainer.innerText = "Varukorgen är tom.";
    return;
    }

    cart.forEach((item, index) => {
        const itemDiv = document.createElement("div");
        itemDiv.innerText = `${item.name}: ${item.price} kr`;
        cartContainer.appendChild(itemDiv);

        itemDiv.addEventListener("click", () => {
            removeFromCart(index);
        })
    })
}

renderCart();