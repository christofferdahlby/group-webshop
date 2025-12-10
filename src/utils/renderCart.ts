import type { Product } from "../models/Product";
import { saveCart } from "../products";

const cartContainer = document.getElementById("cart-items") as HTMLDivElement;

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

export const renderCart = () => {
 
    if(!cartContainer) return;

    const cart = getCart();

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        // Tom varukorg
        const emptyCart = document.createElement("div");
        emptyCart.className = "card text-center mx-auto mt-5 border-0";
        emptyCart.style.maxWidth = "400px";

        const body = document.createElement("div");
        body.className = "card-body";

        // Textbehållare
        const textContainer = document.createElement("div");
        textContainer.innerText = "Varukorgen är tom.";

        // Knappbehållare
        const btnContainer = document.createElement("div");
        const btn = document.createElement("a");
        btn.className = "btn btn-primary btn-sm mt-2";
        btn.href = "/products.html";
        btn.innerText = "Gå till produkter";

        // Bygg ihop
        btnContainer.appendChild(btn);
        body.appendChild(textContainer);
        body.appendChild(btnContainer);
        emptyCart.appendChild(body);
        cartContainer.appendChild(emptyCart);
        return;
    }

    cart.forEach((item, index) => {

        // Produktkort
        const card = document.createElement("div");
        card.className = "card mb-3";

        const row = document.createElement("div");
        row.className = "row g-0";

        // Bildkolumn
        const imgCol = document.createElement("div");
        imgCol.className = "col-md-4";

        const img = document.createElement("img");
        img.src = item.imageUrl;
        img.className = "img-fluid rounded-start";
        imgCol.appendChild(img);

        // Textkolumn
        const bodyCol = document.createElement("div");
        bodyCol.className = " col-md-8";

        const cardBody = document.createElement("div");
        cardBody.className = "card-body";

        const title = document.createElement("h5");
        title.className = "card-title";
        title.innerText = item.name;

        const price = document.createElement("p");
        price.className = "card-text";
        price.innerText = `${item.price.toString()} kr`;

        const descr = document.createElement("p");
        descr.className = "card-text";
        descr.innerHTML = item.description;

        const removeBtn = document.createElement("button");
        removeBtn.className = "btn btn-danger btn-sm mt-2";
        removeBtn.innerText = "Ta bort";

        removeBtn.addEventListener("click", () => {
            removeFromCart(index);
        });

        // Quantity-kontroller

        const qtyContainer = document.createElement("div");
        qtyContainer.className = "d-flex align-items-center gap-2 mt-2";

        const minusBtn = document.createElement("button");
        minusBtn.className = "btn btn-outline-secondary btn-sm";
        minusBtn.innerText = "-";

        const qtyText = document.createElement("span");
        qtyText.innerText = item.quantity?.toString() ?? "1";

        const plusBtn = document.createElement("button");
        plusBtn.className = "btn btn-outline-secondary btn-sm";
        plusBtn.innerText = "+";

        plusBtn.addEventListener("click", () => {
            item.quantity = (item.quantity || 1) + 1;
            saveCart(cart);
            renderCart();
        });

        minusBtn.addEventListener("click", () => {
            if ((item.quantity || 1) > 1) {
                item.quantity!--;
            } else {
                cart.splice(index, 1);
            }
            saveCart(cart);
            renderCart();
        });

        // Bygg ihop
        qtyContainer.appendChild(minusBtn);
        qtyContainer.appendChild(qtyText);
        qtyContainer.appendChild(plusBtn);

        cardBody.appendChild(title);
        cardBody.appendChild(price);
        cardBody.appendChild(descr);
        cardBody.appendChild(qtyContainer);
        cardBody.appendChild(removeBtn);

        bodyCol.appendChild(cardBody);

        row.appendChild(imgCol);
        row.appendChild(bodyCol);
        card.appendChild(row);

        cartContainer.appendChild(card);
    })

    if (cart.length > 0) {
        
        // Här ska det totala priset visas
        const totalPrice = cart.reduce((sum, item) => {
            return sum + item.price * (item.quantity || 1);
        }, 0);

        const totalContainer = document.createElement("div");
        totalContainer.className = "text-end fw-bold fs-5 mt-3";
        totalContainer.innerText = `Totalt: ${totalPrice} kr`;

        cartContainer.appendChild(totalContainer);

        // Gå till kassan
        const checkoutContainer = document.createElement("div");
        checkoutContainer.className = "text-center mt-4 mb-5";

        const checkoutBtn = document.createElement("a");
        checkoutBtn.className = "btn btn-primary btn-lg px-4";
        checkoutBtn.href = "/checkout.html";
        checkoutBtn.innerText = "Gå till kassan";

        checkoutContainer.appendChild(checkoutBtn);
        cartContainer.appendChild(checkoutContainer);

    }
}

renderCart();