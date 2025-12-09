import type { Product } from "./models/Product";
import { products } from "./models/productArray";

const productGrid = document.getElementById("product-grid") as HTMLDivElement;

if(productGrid){
    productGrid.innerHTML = "";
}

export let cart: Product[] = JSON.parse(localStorage.getItem("cart") || "[]");

export const saveCart = (cart: Product[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
}

export const addToCart =  (product: Product) => {
    cart.push(product);
    console.log(cart); // ta bort sen
    saveCart(cart);
}

const renderProducts = (products: Product[]) => {
    if(!productGrid) return; 

    products.forEach((product) => {
        const productContainer = document.createElement("div");
        const productName = document.createElement("h3");
        const imgContainer = document.createElement("div");
        const img = document.createElement("img");
        const priceTag = document.createElement("p");
        const productDescription = document.createElement("p");

        productName.innerHTML = product.name;
        img.src = product.imageUrl;
        priceTag.innerHTML = product.price.toString();
        productDescription.innerHTML = product.description;

        productContainer.addEventListener("click", () => {
            addToCart(product);
        });

        imgContainer.appendChild(img);
        productContainer.appendChild(productName);
        productContainer.appendChild(imgContainer);
        productContainer.appendChild(priceTag);
        productContainer.appendChild(productDescription);

        productGrid.appendChild(productContainer);

    });

}
if (productGrid) {
    renderProducts(products);
}