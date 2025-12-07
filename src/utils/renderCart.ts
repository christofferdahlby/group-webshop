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
        /* const emptyCart = document.createElement("div");
        emptyCart.className = "";
        cartContainer.innerText = "Varukorgen är tom."; */

        const emptyCart = document.createElement("div");
        emptyCart.className = "card text-center mx-auto mt-5 border-0";
        emptyCart.style.maxWidth = "400px";

        const body = document.createElement("div");
        body.className = "card-body";

        body.innerText = "Varukorgen är tom.";

        const btn = document.createElement("a");
        btn.className = "btn btn-primary btn-sm mt-2";
        btn.href = "/products.html";
        btn.innerText = "Gå till produkter";

        body.appendChild(btn);
        emptyCart.appendChild(body);
        cartContainer.appendChild(emptyCart);
        return;
    }

    cart.forEach((item, index) => {
/*         const itemDiv = document.createElement("div");
        itemDiv.className = "card mb-3";
    
        const text = document.createElement("p");
        text.innerText = `${item.name}: ${item.price} kr`;

        const imgContainer = document.createElement("div");
        const img = document.createElement("img");
        img.src = item.imageUrl;
        img.className = "img-fluid rounded-start";
        imgContainer.appendChild(img);

        const deleteButton = document.createElement("button");
        deleteButton.innerHTML = "Ta bort";
        deleteButton.addEventListener("click", () => {
            removeFromCart(index);
        });

        itemDiv.appendChild(text);
        itemDiv.appendChild(imgContainer);
        itemDiv.appendChild(deleteButton);

        cartContainer.appendChild(itemDiv); */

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
    price.innerText = `${item.price} kr`;

    const descr = document.createElement("p");
    descr.className = "card-text";
    descr.innerHTML = item.description;

    const removeBtn = document.createElement("button");
    removeBtn.className = "btn btn-danger btn-sm mt-2";
    removeBtn.innerText = "Ta bort";

    removeBtn.addEventListener("click", () => {
        removeFromCart(index);
    });

    // Bygg ihop
    cardBody.appendChild(title);
    cardBody.appendChild(price);
    cardBody.appendChild(descr);
    cardBody.appendChild(removeBtn);

    bodyCol.appendChild(cardBody);

    row.appendChild(imgCol);
    row.appendChild(bodyCol);
    card.appendChild(row);

    cartContainer.appendChild(card);
    })
}

renderCart();