import type { Product } from "./models/Product";
import { products } from "./models/productArray";

const productGrid = document.getElementById("product-grid") as HTMLDivElement;

if(productGrid){
    productGrid.innerHTML = "";
}

let cart: Product[] = [];

const renderProducts = (products: Product[]) => {
    products.forEach((product) => {
        const productContainer = document.createElement("div");
        const productName = document.createElement("h3");
        const imgContainer = document.createElement("div");
        const img = document.createElement("img");
        const priceTag = document.createElement("p");
        const productDescription = document.createElement("p");

        productName.innerHTML = product.name;
        img.src = product.imageUrl;
        priceTag.innerHTML = product.price;
        productDescription.innerHTML = product.description;

        imgContainer.appendChild(img);
        productContainer.appendChild(productName);
        productContainer.appendChild(imgContainer);
        productContainer.appendChild(priceTag);
        productContainer.appendChild(productDescription);

        productGrid.appendChild(productContainer);

    });

}

renderProducts(products);