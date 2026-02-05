// Restaurant Data (Fake API)
const restaurants = [
    {
        name: "Burger King",
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=400"
    },
    {
        name: "Pizza Hut",
        rating: 4.0,
        image: "images/pizza.jpg"
    },
    {
        name: "Dominos",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400"
    },
    {
        name: "Biryani House",
        rating: 4.3,
        image:  "images/biryani.jpg"
    }
];

const restaurantList = document.getElementById("restaurant-list");
const searchInput = document.getElementById("search");

// Show Restaurants
function displayRestaurants(data) {
    restaurantList.innerHTML = "";
    data.forEach(res => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <img src="${res.image}">
            <h3>${res.name}</h3>
            <p>⭐ Rating: ${res.rating}</p>
        `;

        restaurantList.appendChild(card);
    });
}

// Search Logic
searchInput.addEventListener("input", function () {
    const value = searchInput.value.toLowerCase();
    const filtered = restaurants.filter(r =>
        r.name.toLowerCase().includes(value)
    );
    displayRestaurants(filtered);
});

// Initial Load
displayRestaurants(restaurants);
