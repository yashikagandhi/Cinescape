//1.

let movieName = "Yeh Prem Mol Liya";
let movieRating = 8.5;
let ticketPrice = 100;
let language = "Hindi";
let isAvailable = true;

console.log("Movie Name: ", movieName);
console.log("Movie Rating: ", movieRating);
console.log("Ticket Price: ", ticketPrice);
console.log("Language: ", language);
console.log("Currently Available: ", isAvailable);

//2.

let price = 200;
let quantity = 3;

let totalPrice = price*quantity;

console.log(totalPrice)

//3.

let myVar = 50;
myVar = 30;

const myConst = 40;
// myConst = 45;

console.log("Let Variable: ", myVar);
console.log("Const Variable: ", myConst);

//4.

let rating = 8.2;

if (rating >= 8){
    console.log("Excellent Movie");
}else if (rating >= 6){
    console.log("Good Movie");
}else{
    console.log("Average Movie");
}

//5.

let available = true;
let ticketCost = 250;
let userMoney = 300;

if ( available && (userMoney >= ticketCost)){
    console.log("You can book the ticket");
} else{
    console.log("Cannot book tickets");
}

//6.

let age = 19;

if (age >= 18) {
    console.log("You can watch this movie.");
}else {
    console.log("You cannot watch this movie.");
}

let certificate = "UA";

if (certificate == "U") {
    console.log("Anyone can watch this movie.");
}else if (certificate == "UA") {
    if (age >= 18) {
        console.log("You can watch this movie.");
    }
    else {
        console.log("Parental guidance required.");
    }
} else if (certificate == "A") {
    if (age >= 18) {
        console.log("You can watch this movie.");
    }
    else {
        console.log("You cannot watch this movie.");
    }
}

//7.

function greetings(name){
    console.log("Welcome, " + name + "!");
    console.log("Enjoy Your Movie Experience");
}

greetings("Rahul");

//8.

function calcTicketPrice(price, quantity) {
    return price * quantity;
}

console.log(calcTicketPrice(200, 2));
console.log(calcTicketPrice(250, 3));
console.log(calcTicketPrice(180, 5));

//9.

function discount(amt, discountPercent){
    return (amt - (amt*discountPercent/100))
}

console.log("Final amount: ", discount(500, 10))

//10.

const movieNames = ["Avengers", "Inception", "Interstellar", "Jawan", "Dangal"]

console.log(movieNames);

console.log(movieNames[0]);

console.log(movieNames[movieNames.length - 1]);

movieNames.push("Yeh Prem Mol Liya");
console.log(movieNames);

movieNames.pop();
console.log(movieNames);

console.log(movieNames.length);

console.log(movieNames.includes("Inception"));

//11.

const ratings = [7.5, 8.5, 9.0, 6.5, 8.0];

let total = 0;

let max = 0;
let min = 10;

for (let i = 0; i < ratings.length; i++) {
    total += ratings[i];

    if (max <= ratings[i]){
        max = ratings[i];
    }

    if (min >= ratings[i]){
        min = ratings[i];
    }
}

let avg = total / ratings.length;

console.log ("Total: " + total);
console.log ("Max Rating: " + max);
console.log ("Min Rating: " + min);
console.log ("Average: " + avg);

function goodMovie(rating){
    if (rating >= 8){
        return "Excellent Movie";
    }else if (rating >= 6){
        return "Good Movie";
    }else{
        return "Average Movie";
    }
}

const newArr = ratings.map(goodMovie);

console.log(newArr);

function highRated(rating){
    if (rating > 8){
        return rating;
    }
}

console.log(ratings.filter(highRated));

//12.

const movieObject = {
    id: 101,
    name: "Inception",
    genre: "Sci-Fi",
    language: "English",
    rating: 8.8,
    ticketPrice: 250
}

console.log(movieObject.name);
console.log(movieObject.rating);

movieObject.ticketPrice = 300;
movieObject.releaseYear = 2010;
console.log(movieObject);

//13.

const dune = {
    id: 102,
    name: "Dune",
    genre: "Sci-fi",
    language: "English",
    rating: 8.4,
    ticketPrice: 400,
    releaseYear: 2022
}

const Eetha = {
    id: 102,
    name: "Eetha",
    genre: "Mystery",
    language: "Hindi",
    rating: 8.0,
    ticketPrice: 150,
    releaseYear: 2026
}

const Avengers = {
    id: 103,
    name: "Avengers",
    genre: "Sci-fi",
    language: "English",
    rating: 8.9,
    ticketPrice: 200,
    releaseYear: 2020
}

console.log(dune);
console.log(Eetha);
console.log(Avengers);

//14

for (let i = 0; i<movieNames.length; i++){
    console.log(movieNames[i]);
}

//15

const ratings2 = [5.5, 8.5, 9.0, 6.0, 8.2, 7.0];
for (let i = 0; i<ratings2.length; i++){
    if (ratings2[i] > 8){
        console.log(ratings2[i]);
    }
}

//16

const ticketSales = [500, 750, 1000, 450, 800];

let totalSales_1 = 0;

for (let i = 0; i<ticketSales.length; i++){
    totalSales_1 += ticketSales[i];
}

let totalSales_2 = 0;

for (let x of ticketSales){
    totalSales_2 += x;
}

let totalSales_3 = 0;

ticketSales.forEach(function myFunction(item) {
  totalSales_3 += item;
})

console.log(totalSales_1, totalSales_2, totalSales_3);

//17.

const movieCollection = [
    {
        id: 101,
        name: "Inception",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.8,
        releaseYear: 2010
    },

    {
        id: 102,
        name: "Interstellar",
        genre: "Sci-Fi",
        language: "English",
        rating: 8.7,
        releaseYear: 2014
    },

    {
        id: 103,
        name: "Avengers",
        genre: "Action",
        language: "English",
        rating: 8.5,
        releaseYear: 2026
    },

    {
        id: 104,
        name: "Jawan",
        genre: "Action",
        language: "Hindi",
        rating: 7.8,
        releaseYear: 2023
    },

    {
        id: 105,
        name: "Dangal",
        genre: "Drama",
        language: "Hindi",
        rating: 8.3,
        releaseYear: 2016
    }
];

function displayAllMovies() {
    movieCollection.forEach(function(movie) {
        console.log(movie);
    });
}

function findMovieById(id) {
    for (let i = 0; i<movieCollection.length; i++){
        if (movieCollection[i].id == id){
            return movieCollection[i]
        }
    }
}

function findMovieByGenre(genre) {

    const result = movieCollection.filter(function(movie) {
        return movie.genre === genre;
    });

    console.log(result);
}

function findHighRatedMovies() {
    let result = movieCollection.filter(function(movie) {
        return movie.rating > 8;
    });

    console.log(result);
}

function findMoviesAfter2020() {
    let result = movieCollection.filter(function(movie) {
        return movie.releaseYear > 2020;
    });

    console.log(result);
}

displayAllMovies();

findMovieById(101);

findMovieByGenre("Sci-Fi");

findHighRatedMovies();

findMoviesAfter2020();

//18.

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
        if (movieCollection2[i].name == name){
            return movieCollection2[i];
        }
    }
}

function SearchByGenre(genre) {

    const result = movieCollection.filter(function(movie) {
        return movie.genre === genre;
    });

    console.log(result);
}

function SearchHighRated() {

    const result = movieCollection.filter(function(movie) {
        return movie.rating >= 8;
    });

    console.log(result);
    return result;
}

function SearchByLanguage(language) {

    const result = movieCollection.filter(function(movie) {
        return movie.language === language;
    });

    console.log(result);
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

function checkAvailability(id) {

    let movie = SearchById(id);

    if (movie.isAvailable) {
        return true;
    }

    return false;

}

console.log(displayAllMovies2());


console.log(SearchById(101));

console.log(SearchByName("Inception"));

console.log(SearchByGenre("Sci-Fi"));


let highRatedMovies = SearchHighRated();

for (let i = 0; i<highRatedMovies.length; i++){
    console.log(highRatedMovies[i].name, highRatedMovies[i].rating);
}


console.log(SearchByLanguage("Hindi"));

console.log(calculateTicketCost(101, 3));

console.log(checkAvailability(101));







