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

function displayAllMovies2() {
    movieCollection2.forEach(function(movie) {
        console.log(movie);
    });
}

function SearchById(id) {
    for (let i = 0; i<movieCollection2.length; i++){
        if (movieCollection2[i].id == id){
            return movieCollection2[i];
        }
    }
}

function SearchByName(name) {
    for (let i = 0; i<movieCollection2.length; i++){
        if (movieCollection2[i].name.toLowerCase() == name.toLowerCase()){
            return movieCollection2[i];
        }
    }
}

function SearchByGenre(genre) {

    const result = movieCollection2.filter(
        movie => movie.genre === genre
    )

    result.forEach(function(movie){
        console.log(movie);
    });

    
    return result;
}

function SearchHighRated() {

    const result = movieCollection2.filter(
        movie => movie.rating >= 8
    );

    result.forEach(function(movie){
        console.log(movie);
    });
    return result;
}

function SearchByLanguage(language) {

    const result = movieCollection2.filter(
        movie => movie.language === language
    );

    result.forEach(function(movie){
        console.log(movie);
    });
}

function calculateTicketCost(id, quantity) {

    if (quantity <= 0) {
        return 0;
    }

    let movie = SearchById(id);

    if (!movie.isAvailable) {
        return "This movie is currently unavailable.";
    }

    return movie.ticketPrice * quantity;

}

function ChooseOption() {

    console.log(
        "1. Display All Movies\n2. Search By ID\n3.Search By Name\n4. Filter By Genre\n5. Filter By Language\n6. Display High Rated Movies\n7. Calculate Ticket Cost"
    );

    let userInput = prompt("Enter Option");

    try {

        if (userInput === null || userInput.trim() === "") {
            throw "No input detected";
        }

        if (isNaN(userInput)) {
            throw "Please enter a valid number";
        }

        userInput = Number(userInput);

        if (!Number.isInteger(userInput)) {
            throw "Please enter valid positive integer";
        }

        if ((userInput < 1) || (userInput > 8)){
            throw "Please enter number in valid range"
        }

    } catch(err) {
        console.log("Input is " + err);
        return;
    }

    switch (userInput) {

        case 1:
            displayAllMovies2();
            ChooseOption();
            break;

        case 2: {
            let id = Number(prompt("Enter Movie ID"));
            console.log(SearchById(id));
            ChooseOption();
            break;
        }

        case 3: {
            let name = prompt("Enter Movie Name");
            console.log(SearchByName(name));
            ChooseOption();
            break;
        }

        case 4: {
            let genre = prompt("Enter Genre");
            SearchByGenre(genre);
            ChooseOption();
            break;
        }

        case 5: {
            let language = prompt("Enter Language");
            SearchByLanguage(language);
            ChooseOption();
            break;
        }

        case 6: {
            SearchHighRated();
            console.log("Hello");
            ChooseOption();
            break;
        }

        case 7: {
            let id = Number(prompt("Enter Movie ID"));
            let quantity = Number(prompt("Enter Ticket Quantity"));

            console.log("Total Cost:", calculateTicketCost(id, quantity));

            ChooseOption();
            break;
        }

        default: {
            console.log("Please Enter a Valid Input");
            ChooseOption();
            break;
        }

    }
}

ChooseOption();