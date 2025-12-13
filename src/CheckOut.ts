import { updateCartBadge } from "./utils/cartService";
import { renderCheckout } from "./utils/renderCheckout";

const paymentRadios = document.querySelectorAll<HTMLInputElement>("input[name='payment']");
const cardInfo = document.getElementById("cardInfo") as HTMLDivElement;
const klarnaInfo = document.getElementById("klarnaInfo") as HTMLDivElement;
const swishInfo = document.getElementById("swishInfo") as HTMLDivElement;

paymentRadios.forEach((radio: HTMLInputElement) => {
    radio.addEventListener("change", () => {
        cardInfo.classList.add("d-none");
        klarnaInfo.classList.add("d-none");
        swishInfo.classList.add("d-none");

        if (radio.value === "card") cardInfo.classList.remove("d-none");
        if (radio.value === "klarna") klarnaInfo.classList.remove("d-none");
        if (radio.value === "swish") swishInfo.classList.remove("d-none");
    });
});

const placeOrder = document.getElementById("place-order") as HTMLButtonElement;
const loader = document.getElementById("loader") as HTMLDivElement;
const overlay = document.getElementById("overlay") as HTMLDivElement;

placeOrder.addEventListener("click", () => {
      
      overlay.style.display = "block";
      loader.style.display = "flex";
      loader.classList.remove("done");

      setTimeout(() => {
            loader.classList.add("done");        
      }, 3000);
      });

renderCheckout();
updateCartBadge();