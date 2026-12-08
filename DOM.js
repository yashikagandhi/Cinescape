const movieCollection2 = [

    {
        id: 101,
        name: "Inception",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.8,
        releaseYear: 2010,
        ticketPrice: 250,
        isAvailable: true
    },

    {
        id: 102,
        name: "Interstellar",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.7,
        releaseYear: 2014,
        ticketPrice: 300,
        isAvailable: true
    },

    {
        id: 103,
        name: "Avengers",
        genre: "Action",
        language: "English",
        rating: 8.5,
        releaseYear: 2026,
        ticketPrice: 350,
        isAvailable: true
    },

    {
        id: 104,
        name: "Jawan",
        genre: "Action",
        language: "Hindi",
        rating: 7.8,
        releaseYear: 2023,
        ticketPrice: 200,
        isAvailable: true
    },

    {
        id: 105,
        name: "Dangal",
        genre: "Drama",
        language: "Hindi",
        rating: 8.3,
        releaseYear: 2016,
        ticketPrice: 180,
        isAvailable: false
    },

    {
        id: 106,
        name: "Dune",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.0,
        releaseYear: 2021,
        ticketPrice: 280,
        isAvailable: true
    },

    {
        id: 107,
        name: "3 Idiots",
        genre: "Comedy",
        language: "Hindi",
        rating: 8.4,
        releaseYear: 2009,
        ticketPrice: 220,
        isAvailable: true
    },

    {
        id: 108,
        name: "The Dark Knight",
        genre: "Action",
        language: "English",
        rating: 9.0,
        releaseYear: 2008,
        ticketPrice: 270,
        isAvailable: false
    }

];

const movieContainer = document.getElementById("movieContainer");

let allMoviesHTML = "";

// movieCollection2.forEach((movie) => {

//     let movieCard = `
//         <div class="movieCard">
//             <h3>${movie.name}</h3>
//             <p>Rating: ${movie.rating}</p>
//         </div>
//     `;

//     allMoviesHTML += movieCard;

// });

movieCollection2.forEach((movie) => {

    let movieCard = `
    <div class="col-12 col-sm-6 col-md-4 col-lg-3 p-3">
        <figure  class = "card">
        <img src="/images/YehPremMolLiya.jpg" alt="Yeh Prem Mol Liya" class="card-img-top">
        <figcaption class = "card-body">
            <h3>${movie.name}</h3>
            <p>Rating: ${movie.rating}</p>
            <button type="button" class="btn btn-outline-danger">Add to Watchlist</button>
        </figcaption>    
                
    </figure>
</div>`;

    allMoviesHTML += movieCard;

});

movieContainer.innerHTML = allMoviesHTML;

