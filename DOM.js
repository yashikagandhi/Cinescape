const movieCollection2 = [

    {
        id: 101,
        name: "Ramayana",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.8,
        releaseYear: 2010,
        ticketPrice: 250,
        isAvailable: true,
        image: "/images/Ramayana.jpg"
    },

    {
        id: 102,
        name: "Yeh Prem Mol Liya",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.7,
        releaseYear: 2014,
        ticketPrice: 300,
        isAvailable: true,
        image: "/images/YehPremMolLiya.jpg"
    },

    {
        id: 103,
        name: "Avengers: Doomsday",
        genre: "Action",
        language: "English",
        rating: 8.5,
        releaseYear: 2026,
        ticketPrice: 350,
        isAvailable: true,
        image: "/images/AvengersDoomsday.jpg"
    },

    {
        id: 104,
        name: "Gunmaaster: G9",
        genre: "Action",
        language: "Hindi",
        rating: 7.8,
        releaseYear: 2023,
        ticketPrice: 200,
        isAvailable: true,
        image: "/images/GunmaasterG9.jpg"
    },

    {
        id: 105,
        name: "Eetha",
        genre: "Drama",
        language: "Hindi",
        rating: 8.3,
        releaseYear: 2016,
        ticketPrice: 180,
        isAvailable: false,
        image: "/images/Eetha.jpg"
    },

    {
        id: 106,
        name: "Dune",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.0,
        releaseYear: 2021,
        ticketPrice: 280,
        isAvailable: true,
        image: "/images/Dune.jpg"
    },

    {
        id: 107,
        name: "King Of Salangpur",
        genre: "Comedy",
        language: "Hindi",
        rating: 8.4,
        releaseYear: 2009,
        ticketPrice: 220,
        isAvailable: true,
        image: "/images/KingOfSalangpur.jpg"
    },

    {
        id: 108,
        name: "Maatrubhumi",
        genre: "Action",
        language: "English",
        rating: 9.0,
        releaseYear: 2008,
        ticketPrice: 270,
        isAvailable: false,
        image: "/images/Matrubhumi.jpg"
    }

];

const movieContainer = document.getElementById("movieContainer");

movieCollection2.forEach((movie) => {

    const movieCard = document.createElement("div");
    movieCard.className = "col-12 col-sm-6 col-md-4 col-lg-3 p-3";
    
    const figure = document.createElement("figure");
    figure.className = "card";

    const image = document.createElement("img");
    image.src = movie.image;
    image.alt = movie.name;
    image.className = "card-img-top";

    const figcaption = document.createElement("figcaption");
    figcaption.className = "card-body";

    const heading = document.createElement("h3");
    heading.textContent = movie.name;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${movie.rating}`;

    const button = document.createElement("button");
    button.className = "btn btn-outline-danger Add";
    button.textContent = "Add to Watchlist";


    figcaption.append(heading, rating, button);
    figure.append(image, figcaption);
    movieCard.appendChild(figure);
    movieContainer.appendChild(movieCard);

});


let count = 0;
const watchlist = document.getElementById("watchlist");

const addButtons = document.querySelectorAll(".Add");
const currWatchlist = [];


addButtons.forEach((button) => {

    const figcaption = button.parentElement;
    const movieName = figcaption.querySelector("h3").textContent;

    button.onclick = () => {

        if (button.classList.contains("Add")) {

            count++;
            button.textContent = "Remove from Watchlist";
            button.classList.replace("Add", "Remove");
            currWatchlist.push(movieName);

        }

        else if (button.classList.contains("Remove")) {

            count--;
            button.textContent = "Add to Watchlist";
            button.classList.replace("Remove", "Add");
            const index = currWatchlist.indexOf(movieName);
            currWatchlist.splice(index, 1);

        }

        watchlist.textContent = `Items added to Watchlist: ${count}`;

    };

});


const watchlistMenu = document.getElementById("watchlist-menu");

watchlist.addEventListener("click", displayList);

function displayList() {

    watchlistMenu.innerHTML = currWatchlist.map((movie) => {
        return `<li>${movie}</li>`;
    }).join("");

}

const searchButton = document.getElementById("searchBtn");

searchButton.addEventListener("click", searchMovies);

function searchMovies(){

    movieContainer.innerHTML = "";
    
    const searchQuery = document.getElementById("q").value.trim();

    const results = movieCollection2.filter((movie) => {
        return movie.name.toLowerCase().includes(searchQuery.toLowerCase());
    });

    if (results.length === 0) {
        movieContainer.textContent = "No movies found.";
        return;
    }


    results.forEach((movie) => {

    const movieCard = document.createElement("div");
    movieCard.className = "col-12 col-sm-6 col-md-4 col-lg-3 p-3";
    
    const figure = document.createElement("figure");
    figure.className = "card";

    const image = document.createElement("img");
    image.src = movie.image;
    image.alt = movie.name;
    image.className = "card-img-top";

    const figcaption = document.createElement("figcaption");
    figcaption.className = "card-body";

    const heading = document.createElement("h3");
    heading.textContent = movie.name;

    const rating = document.createElement("p");
    rating.textContent = `Rating: ${movie.rating}`;

    const button = document.createElement("button");
    button.className = "btn btn-outline-danger Add";
    button.textContent = "Add to Watchlist";


    figcaption.append(heading, rating, button);
    figure.append(image, figcaption);
    movieCard.appendChild(figure);
    movieContainer.appendChild(movieCard);

    });
}
