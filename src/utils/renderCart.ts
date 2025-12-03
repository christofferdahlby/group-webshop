import type { Product } from "../models/Product";

const cartContainer = document.getElementById("cart") as HTMLDivElement;

const getCart = (): Product[] => {
    const stored = localStorage.getItem("cart");
    try {
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
    
};

const renderCart = () => {

    if(!cartContainer) return;

    const cart = getCart();

    cartContainer.innerHTML = "";

    if (cart.length === 0) {
    cartContainer.innerText = "Varukorgen är tom.";
    return;
    }

    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.innerText = `${item.name}: ${item.price} kr`;
        cartContainer.appendChild(itemDiv);
    })
}

renderCart();