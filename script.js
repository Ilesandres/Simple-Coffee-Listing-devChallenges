document.addEventListener("DOMContentLoaded", () => {
  const API_URL =
    "https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json";

  const productsContainer = document.getElementById("products-panel");
  const allProductsBtn = document.getElementById("all-products-btn");
  const availableNowBtn = document.getElementById("available-products-btn");

  let allCoffes = [];

  const createStarSvg = (filled) => {
    return `<img class="vector-2" src="${
      filled ? "./img/Star_fill.svg" : "./img/Star.svg"
    }" alt='Star'/>`;
  };

  const renderSingleCoffeCard = (coffe) => {
    const card = document.createElement("article");
    card.classList.add("product");
    card.innerHTML = `
            <div class="picture">
                <img
                    class="capuccino"
                    src="${coffe.image}"
                    alt="${coffe.name} coffe"
                />

                ${
                  coffe.popular
                    ? '<span class="popular-tag">Popular</span>'
                    : ""
                }
            </div>  
            
            <div class="info">
                <h2 class="nombre">${coffe.name}</h2>
                <div class="precio">
                    <span class="text-wrapper-2">$${coffe.price}</span>
                </div>
            </div>

            <div class="status">
                <div class="valoracion">
                    ${
                      coffe.rating !== null
                        ? `
                        <div class="star-fill" aria-hidden="true">
                            ${createStarSvg(true)}
                        </div>
                        <span class="ranking" aria-label="Rating ${
                          coffe.rating
                        } out of 5">${coffe.rating}</span>
                        <span class="votes">(${coffe.votes} votes)</span>
                        `
                        : `
                        <div class="star-fill" aria-hidden="true">
                            ${createStarSvg(false)}
                        </div>
                        <span class="no-ratings">No ratings</span>
                        `
                    }
                </div>
                ${
                  !coffe.available
                    ? '<div class="available-tag">Sold out</div>'
                    : ""
                }
            </div>
        `;
    productsContainer.appendChild(card);
  };

  const renderAllCards = (coffes = []) => {
    productsContainer.innerHTML = "";
    document.body.classList.add("no-scroll");
    coffes.forEach((coffe, index) => {
      setTimeout(() => {
        renderSingleCoffeCard(coffe);
      }, index * 250);
    });

    const totalDelay = coffes.length * 250 + 500;
    setTimeout(() => {
      document.body.classList.remove("no-scroll");
    }, totalDelay);
  };

  const fetchAndRenderCoffes = async () => {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      allCoffes = await response.json();
      renderAllCards(allCoffes);
    } catch (error) {
      console.error("Error fetching coffe data:", error);
      productsContainer.innerHTML =
        '<p style="color: red; text-align:center;">Error al cargar los datos. Revisa la consola para mas detalles.</p>';
    }
  };

  allProductsBtn.addEventListener("click", () => {
    allProductsBtn.classList.add("active");
    availableNowBtn.classList.remove("active");
    renderAllCards(allCoffes);
  });

  availableNowBtn.addEventListener("click", () => {
    availableNowBtn.classList.add("active");
    allProductsBtn.classList.remove("active");
    const availableCoffes = allCoffes.filter((coffe) => coffe.available);
    renderAllCards(availableCoffes);
  });

  fetchAndRenderCoffes();
});
