import { getCart, saveCart, updateCartBadge, removeFromCart } from "../utils/cartService";
import type { Product } from "../models/Product";

export const renderCheckout = () => {
    const cart: Product[] = getCart();
    const container = document.getElementById("checkout-cart") as HTMLDivElement;
    const showTotal = document.getElementById("checkout-total") as HTMLParagraphElement;

    if(container) {
        container.innerHTML = "";
    }

    if (cart.length === 0) {
        container.innerHTML = "<p>Varukorgen är tom.</p>";
        showTotal.textContent = "Totalt: 0 kr";
        return;
    }

    cart.forEach((item, index) => {
        const wrapper = document.createElement("div");
        wrapper.className = "checkout-item d-flex align-items-center";

        const img = document.createElement("img");
        img.src = item.imageUrl;
        img.alt = item.name;
        img.className = "smollImg";

        const name = document.createElement("p");
        name.textContent = item.name;

        // Kvantitetskontroller
        const qtyRow = document.createElement("div");
        qtyRow.className = "qty-row";

        const minusBtn = document.createElement("button");
        minusBtn.textContent = "-";
        minusBtn.className = "btn btn-outline-secondary btn-sm";

        const qtyText = document.createElement("span");
        qtyText.textContent = item.quantity?.toString() ?? "1";

        const plusBtn = document.createElement("button");
        plusBtn.textContent = "+";
        plusBtn.className = "btn btn-outline-secondary btn-sm";

        plusBtn.addEventListener("click", () => {
            item.quantity = (item.quantity || 1) + 1;
            saveCart(cart);
            renderCheckout();
            updateCartBadge();
        });

        minusBtn.addEventListener("click", () => {
            if ((item.quantity || 1) > 1) {
                item.quantity!--;
            } else {
                removeFromCart(index);
            }
            saveCart(cart);
            renderCheckout();
            updateCartBadge();
        });

        // Ta bort-knapp
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Ta bort";
        removeBtn.className = "btn btn-danger btn-sm";

        removeBtn.addEventListener("click", () => {
            removeFromCart(index);
            renderCheckout();
            updateCartBadge();
        });

        // Bygg ihop
        qtyRow.appendChild(minusBtn);
        qtyRow.appendChild(qtyText);
        qtyRow.appendChild(plusBtn);

        wrapper.appendChild(img);
        wrapper.appendChild(name);
        wrapper.appendChild(qtyRow);
        wrapper.appendChild(removeBtn);

        container.appendChild(wrapper);
    });

    // Totalpris
    const total = cart.reduce((sum, item) => {
        return sum + item.price * (item.quantity || 1);
    }, 0);

    showTotal.textContent = `Totalt: ${total} kr`;
};
