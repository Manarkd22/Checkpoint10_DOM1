

const totalPriceElement = document.querySelector(".total");

// Tous les produits
const cards = document.querySelectorAll(".card");


// Fonction pour calculer le total
function updateTotalPrice() {
  let total = 0;

  cards.forEach((card) => {
    // Récupérer le PU
    const unitPrice = parseInt(
      card.querySelector(".unit-price").textContent
    );

    // Récupérer la quantité
    const quantity = parseInt(
      card.querySelector(".quantity").textContent
    );

   
    total += unitPrice * quantity;
  });

  // Mettre à jour l'affichage
  totalPriceElement.textContent = `${total} $`;
}


cards.forEach((card) => {
  // Boutons
  const plusBtn = card.querySelector(".fa-plus-circle");
  const minusBtn = card.querySelector(".fa-minus-circle");
  const trashBtn = card.querySelector(".fa-trash-alt");
  const heartBtn = card.querySelector(".fa-heart");

  // Quantité
  const quantityElement = card.querySelector(".quantity");

  
  // Bouton "+"
  
  plusBtn.addEventListener("click", () => {
    quantityElement.textContent++;
    updateTotalPrice();
  });

  
  // Bouton "-"
  
  minusBtn.addEventListener("click", () => {
    if (quantityElement.textContent > 0) {
      quantityElement.textContent--;
      updateTotalPrice();
    }
  });

  
  // Bouton Supprimer
  
  trashBtn.addEventListener("click", () => {
    card.closest(".card-body").remove();
    updateTotalPrice();
  });

  
  // Bouton Like (coeur)
  
  heartBtn.addEventListener("click", () => {
    heartBtn.classList.toggle("liked");

    if (heartBtn.classList.contains("liked")) {
      heartBtn.style.color = "red";
    } else {
      heartBtn.style.color = "black";
    }
  });
});
