import type { Product } from "./models/Product";
import { renderCart } from "./utils/renderCart";

const radios = document.querySelectorAll("input[name='payment']") 
const cardInfo = document.getElementById("cardInfo") as HTMLDivElement  ;
const swishInfo = document.getElementById("swishInfo") as HTMLDivElement;
const klarnaInfo = document.getElementById("klarnaInfo") as HTMLDivElement;


radios.forEach(r => {
  r.addEventListener("change", () => {
    const radio = r as HTMLInputElement

    // Dölj allt först
    cardInfo.style.display = "none";
    swishInfo.style.display = "none";
    klarnaInfo.style.display = "none";


    //Här när man väljer en av alternativen så visas bara den
    if (radio.value === "card") {
      cardInfo.style.display = "block";

    } else if (radio.value === "Swish"){
      swishInfo.style.display = "block";

    } else if (radio.value === "Klarna") {
      klarnaInfo.style.display = "block";
    }

  });
});

//Här skappar jag html i DOM:n
export const summaryBox = () => {
  const checkOutSection = document.createElement("div");
  const placeOrder = document.createElement("button");

 
      checkOutSection.className = "checkout-container";

      placeOrder.textContent = "Slutför Köp";
      placeOrder.type = "submit";
      placeOrder.id = "checkOutBtn"
      placeOrder.className = "btnMiniDiv";


      // loader overlay som ska oxå är en checkmark //
      const loader = document.getElementById("loader") as HTMLDivElement;

      placeOrder.addEventListener("click", () => {
      loader.style.display = "block";

        loader.classList.remove("done");

      setTimeout(() => {
            loader.classList.add("done");        
      }, 3000);
      });


      checkOutSection.appendChild(placeOrder);
      document.body.appendChild(checkOutSection);
}

function getCart(cart: any[]) {
  localStorage.setItem("cart",JSON.stringify(cart));
}

function loadCart(): any[] {
  return JSON.parse(localStorage.getItem("cart") || "[]" );
}

function calculateCartTotal(cart: any[]): number {
  return cart.reduce((sum, item) => {
    return sum + item.price * (item.quantity || 1);
  }, 0);

}

function renderTotal() {
    const cart = loadCart();
    const total = calculateCartTotal(cart);

    const totalEl = document.getElementById("result")!;
    totalEl.textContent = `Totalt: ${total} kr`;
    totalEl.className = "totResult";
  }


  function renderCheckoutImages() {
  const cart: Product[] = loadCart();
  const container = document.getElementById("CheckImg")!;

  container.innerHTML = "";

  cart.forEach(item => {
    const img = document.createElement("img");
    img.src = item.imageUrl;
    img.alt = item.name
    img.className = "smollImg"

    container.appendChild(img);
  });
}
renderCheckoutImages();
renderTotal();
renderCart();
summaryBox();