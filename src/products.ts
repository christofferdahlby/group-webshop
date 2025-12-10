import type { Product } from "./models/Product";
import { products } from "./models/productArray";

const productGrid = document.getElementById("product-grid") as HTMLDivElement;

if(productGrid){
    productGrid.innerHTML = "";
    productGrid.className = "row g-4";
}

export let cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const saveCart = (cart: Product[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
}

export const addToCart =  (product: Product) => {

    const existing = cart.find(p => p.name === product.name);

    if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    saveCart(cart);
}

const renderProducts = (products: Product[]) => {
    if(!productGrid) return; 

    products.forEach((product) => {

        // Kolumn (desktop)
        const col = document.createElement("div");
        col.className = "col-12 col-md-6";

        // Produktkort
        const card = document.createElement("div");
        card.className = "card h-100 shadow-sm";

        // Bild
        const img = document.createElement("img");
        img.src = product.imageUrl;
        img.alt = product.name;
        img.className = "img-fluid product-image";
       

        // Behållare
        const cardBody = document.createElement("div");
        cardBody.className = "card-body";

        // Produktnamn
        const productName = document.createElement("h5");
        productName.className = "card-title";
        productName.textContent = product.name;

        // Pris
        const priceTag = document.createElement("p");
        priceTag.className = "card-text fw-bold";
        priceTag.textContent = (product.price.toString() + " kr");

        // Produktbeskrivning
        const productDescription = document.createElement("p");
        productDescription.className = "card-text text-muted";
        productDescription.textContent = product.description;

        // Knapp
        const buyBtn = document.createElement("button");
        buyBtn.className = "btn btn-primary mt-auto"; 
        buyBtn.textContent = "Lägg i kundkorgen";

        // Lägg till i kundkorgen
        buyBtn.addEventListener("click", () => {
            addToCart(product);
        });

        // Bygg ihop
        cardBody.appendChild(productName);
        cardBody.appendChild(priceTag);
        cardBody.appendChild(productDescription);
        cardBody.appendChild(buyBtn);

        card.appendChild(img);
        card.appendChild(cardBody);

        col.appendChild(card);
        productGrid.appendChild(col);

    });

}
if (productGrid) {
    renderProducts(products);
}