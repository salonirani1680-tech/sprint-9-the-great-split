
// Movie Database
const movies = [
    {
        id: 1,
        title: "Inception",
        genre: "Action",
        year: 2010,
        rating: 8.8,
        image: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
        description: "A skilled thief enters people's dreams to steal secrets and attempts to plant an idea inside someone's mind."
    },
    {
        id: 2,
        title: "Interstellar",
        genre: "Drama",
        year: 2014,
        rating: 8.7,
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
        description: "A team of explorers travels beyond this galaxy to discover whether mankind has a future among the stars."
    },
    {
        id: 3,
        title: "Joker",
        genre: "Drama",
        year: 2019,
        rating: 8.4,
        image: "https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
        description: "A failed comedian struggles with society and gradually transforms into a dangerous criminal."
    },
    {
        id: 4,
        title: "The Dark Knight",
        genre: "Action",
        year: 2008,
        rating: 9.0,
        image: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
        description: "Batman faces the Joker, a criminal mastermind who creates chaos in Gotham City."
    },
    {
        id: 5,
        title: "The Hangover",
        genre: "Comedy",
        year: 2009,
        rating: 7.7,
        image: "https://image.tmdb.org/t/p/w500/A0uS9rHR56FeBtpjVki16M5xxSW.jpg",
        description: "Three friends wake up after a wild bachelor party and try to find their missing friend."
    },
    {
        id: 6,
        title: "Shutter Island",
        genre: "Thriller",
        year: 2010,
        rating: 8.2,
        image: "https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUtwK5ysFbg3kEx.jpg",
        description: "A detective investigates the mysterious disappearance of a patient from a psychiatric hospital."
    },
    {
        id: 7,
        title: "Titanic",
        genre: "Drama",
        year: 1997,
        rating: 7.9,
        image: "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg",
        description: "Two people from different social backgrounds fall in love aboard the ill-fated Titanic."
    },
    {
        id: 8,
        title: "Free Guy",
        genre: "Comedy",
        year: 2021,
        rating: 7.1,
        image: "https://image.tmdb.org/t/p/w500/xmbU4JTUm8rsdtn7Y3Fcm30GpeT.jpg",
        description: "A bank teller discovers that he is actually a background character in a video game."
    }
];

// Watchlist from Local Storage
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

// Display Movies
function displayMovies(movieList, containerId) {
    const container = document.getElementById(containerId);

    if (!movieList.length) {
        container.innerHTML = '<p class="empty-message">No movies found.</p>';
        return;
    }

    container.innerHTML = movieList.map(movie => `
        <div class="movie-card">
            <img src="${movie.image}" alt="${movie.title}"
                 onerror="this.src='https://placehold.co/300x450/171722/ffffff?text=Movie'">

            <div class="movie-info">
                <h3>${movie.title}</h3>
                <p>${movie.genre} • ${movie.year}</p>
                <p class="rating">★ ${movie.rating}/10</p>

                <div class="card-actions">
                    <button class="details-btn"
                        onclick="showDetails(${movie.id})">Details</button>

                    <button onclick="toggleWatchlist(${movie.id})">
                        ${watchlist.includes(movie.id) ? "♥ Added" : "+ My List"}
                    </button>
                </div>
            </div>
        </div>
    `).join("");
}

// Update All Movies
function updateMovies(movieList = movies) {
    displayMovies(movieList, "movieGrid");
    document.getElementById("movieCount").textContent =
        movieList.length + " Movies";
    displayWatchlist();
}

// Filter Movies
function filterMovies(category, button) {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    const filtered = category === "All"
        ? movies
        : movies.filter(movie => movie.genre === category);

    updateMovies(filtered);
}

// Search Movies
function searchMovies() {
    const query = document.getElementById("searchInput")
        .value.toLowerCase().trim();

    const filtered = movies.filter(movie =>
        movie.title.toLowerCase().includes(query) ||
        movie.genre.toLowerCase().includes(query)
    );

    document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    updateMovies(filtered);

    document.getElementById("movies").scrollIntoView({
        behavior: "smooth"
    });
}

// Live Search
document.getElementById("searchInput").addEventListener("input", searchMovies);

// Watchlist
function toggleWatchlist(id) {
    if (watchlist.includes(id)) {
        watchlist = watchlist.filter(movieId => movieId !== id);
    } else {
        watchlist.push(id);
    }

    localStorage.setItem("watchlist", JSON.stringify(watchlist));
    updateMovies();
}

// Display Watchlist
function displayWatchlist() {
    const savedMovies = movies.filter(movie =>
        watchlist.includes(movie.id)
    );

    displayMovies(savedMovies, "watchlistGrid");
}

// Movie Details
function showDetails(id) {
    const movie = movies.find(item => item.id === id);

    if (!movie) return;

    document.getElementById("modalImage").src = movie.image;
    document.getElementById("modalTitle").textContent = movie.title;
    document.getElementById("modalGenre").textContent =
        movie.genre + " • " + movie.year;
    document.getElementById("modalDescription").textContent =
        movie.description;
    document.getElementById("modalRating").textContent =
        "★ Rating: " + movie.rating + "/10";

    const btn = document.getElementById("modalWatchlistBtn");

    btn.textContent = watchlist.includes(id)
        ? "Remove from My List"
        : "Add to My List";

    btn.onclick = () => {
        toggleWatchlist(id);
        showDetails(id);
    };

    document.getElementById("movieModal").classList.add("show");
}

// Close Modal
function closeModal() {
    document.getElementById("movieModal").classList.remove("show");
}

// Close modal on outside click
document.getElementById("movieModal").addEventListener("click", event => {
    if (event.target.id === "movieModal") {
        closeModal();
    }
});

// Initial Load
updateMovies();
