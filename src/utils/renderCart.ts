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
    
        const text = document.createElement("p");
        text.innerText = `${item.name}: ${item.price} kr`;

        const imgContainer = document.createElement("div");
        const img = document.createElement("img");
        img.src = item.imageUrl;
        imgContainer.appendChild(img);

        const deleteButton = document.createElement("button");
        deleteButton.innerHTML = "Ta bort";
        deleteButton.addEventListener("click", () => {
            removeFromCart(index);
        });

        itemDiv.appendChild(text);
        itemDiv.appendChild(imgContainer);
        itemDiv.appendChild(deleteButton);

        cartContainer.appendChild(itemDiv);
    })
}

renderCart();