import { products } from "../models/productArray";
import type { Product } from "../models/Product";
import { summaryBox } from "../main";

function calculateTotal(product: Product, quantity: number): number {

  return product.price * quantity;
}

const myProduct = products[0];
const quantity = 1;

const total = calculateTotal(myProduct, quantity);
console.log(`Total cost: $${total}`);

summaryBox();

