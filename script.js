const API_KEY = " place your api key";
const emotionGenre = {
happy:35,
sad:18,
romantic:10749,
angry:28,
bored:99
};

async function getMovies(emotion){

const genreId = emotionGenre[emotion];

const url = `https://api.themoviedb.org/3/discover/movie?api_key=${API_KEY}&with_genres=${genreId}`;

const response = await fetch(url);
const data = await response.json();

displayMovies(data.results);

}

function displayMovies(movies){

const movieContainer = document.getElementById("movies");

movieContainer.innerHTML="";

movies.slice(0,10).forEach(movie=>{

const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

const movieCard = `
<div class="movie-card">

<img src="${poster}">

<div class="movie-title">
${movie.title}
</div>

</div>
`;

movieContainer.innerHTML += movieCard;

});

}