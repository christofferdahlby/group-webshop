import { products } from "../models/productArray";
import type { Product } from "../models/Product";
import { summaryBox } from "../main";

let i = 10;

function calculateTotal(product: Product, quantity: number): number {

  return product.price * quantity;
};

const myProduct = products[0];
const quantity = i;

const total = calculateTotal(myProduct, quantity);

document.getElementById("result")!.textContent = `Total cost: $${total}`;



summaryBox();

