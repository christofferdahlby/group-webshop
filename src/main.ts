import './style.css'

const radios = document.querySelectorAll("input[name='payment']");
const cardInfo = document.getElementById("cardInfo");
const swishInfo = document.getElementById("swishInfo");
const klarnaInfo = document.getElementById("klarnaInfo");

radios.forEach(radio => {
  radio.addEventListener("change", () => {
    cardInfo?.style.display = "none";
    swishInfo?.style.display = "none";
    klarnaInfo?.style.display = "none";

    if ()
  })
})
