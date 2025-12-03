import './style.css'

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

    if (radio.value === "card") {
      cardInfo.style.display = "block";

    } else if (radio.value === "Swish"){
      swishInfo.style.display = "block";

    } else if (radio.value === "Klarna") {
      klarnaInfo.style.display = "block";
    }


  });
});
