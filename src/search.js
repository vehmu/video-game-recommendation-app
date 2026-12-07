import { API_KEY } from './config.js'; //PUT API KEY IN THIS CONFIG FILE.
import { changeModalInfo } from './modal.js';


let games = [];

$(function () {
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    //createModalEl(); //creates modal element
    const API_URL = "https://rawg.io/api/games?";

    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let query = "";
    let genreFilter = "";
    let platformFilter = "";
    let likedGames = JSON.parse(localStorage.getItem("likedGames")) || [];
    let detailsButtonIndex = 0;
    let genreText = "";
    let platformText = "";
    let queryText = "";
    let isSearching = false;

    //elements
    const statusEl = $("#status-text");
    const gameListEL = $("#game-list");
    const genreFilterEl = $("#genre-filter");
    const platformFilterEl = $("#platform-filter");
    const searchBar = $("#search-bar");

    searchBar.val("");
    genreFilterEl.val("");
    platformFilterEl.val("");

    function displayLikedGames() {
        $("#liked-games").empty();

        likedGames.forEach((game) => {
            $("<li>").addClass("list-group-item")
                .text(game.name)
                .appendTo("#liked-games");
        });

        if (likedGames.length === 0) {
            $("<li>").addClass("list-group-item")
                .text("No liked games yet.")
                .appendTo("#liked-games");
        }
    }

    async function displayGames() {
        games.forEach((game, index) => {
            createGameElement(game, index);
        });

        displayLikedGames();
        $("#profile").show();
    }

    function createGameElement(game, index) {
        const bgImage = game.background_image;
        let gameReleasedDate = "";
        //create one game element
        const card = $("<div>").addClass("card border-0 w-100 vh-100 overflow-hidden");

        if (game.released) {
            gameReleasedDate = game.released.substring(0, 4);
        } else {
            gameReleasedDate = "No Released Date";
        }

        const likeButton = $("<button>").attr("type", "button")
            .addClass("btn like-button")
            .text(likedGames.some((g) => g.id === game.id) ? "Remove from Library" : "Add to Library")
            .on("click", () => {

                //creates new liked game object with necessary info
                const likedGame = {
                    id: game.id,
                    backgroundImageURL: game.background_image,
                    name: game.name,
                    releaseDate: game.released,
                    platforms: game.platforms,
                    genres: game.genres,
                    stores: game.stores,
                    metacriticRating: game.metacritic,
                    overallRating: game.rating,
                    esrbRating: game.esrb_rating,
                    status: {
                        isCompleted: false,
                        started: false,
                        inProgress: false
                    },
                    hoursPerWeek: 0,
                    notes: "",
                    personalRating: 0,
                    review: ""
                }

                console.log(likedGame);
                let index = likedGames.findIndex((g) => g.id === game.id);

                if (index === -1) {
                    likedGames.push(likedGame);
                    likeButton.text("Remove from Library");
                } else {
                    likedGames.splice(index, 1);
                    likeButton.text("Add to Library");
                }

                localStorage.setItem("likedGames", JSON.stringify(likedGames));
                displayLikedGames();
            });

        //uses data("index") to keep track of what game info to display in the modal that shows up once the details button is pressed.
        const detailsButton = $("<button>").attr("type", "button")
            .addClass("btn btn-lg details-button").attr("data-bs-toggle", "modal").attr("data-bs-target", "#modal")
            .text("Details").data("index", detailsButtonIndex)
            .on("click", function () {
                $(this).toggleClass("pressed"); //allows you to find the index the game, to access contents later
                if ($(this).hasClass("pressed")) {
                    const currentGame = games[$(this).data("index")];
                    changeModalInfo($(this), currentGame);
                }
            });

        detailsButtonIndex++;

        //like and details buttons
        const buttons = $("<div>").addClass("d-flex gap-2 align-right position-absolute float-right justify-content-right buttons").css("right", "0").css("bottom", "0").css("padding", "1.5em").append(detailsButton, likeButton);

        //card body: basic info for each game (name, year) and bg image (blurred background image)
        const bgLayer = $("<div>").addClass("bg-image").css("background-image", `url(${bgImage})`);

        const cardBody = $("<div>").addClass("card-body d-flex flex-column");
        cardBody.append(
            $("<h2>").addClass("card-title text-white me-auto fw-bold ").css("background", "black").text(game.name),
            $("<h5>").addClass("text-white me-auto").css("background", "black").text(gameReleasedDate),
            buttons
        ).css("z-index", "1");

        //separate div that adds both the background and card body
        $("<div>").append(card.append(bgLayer, cardBody))
            .addClass("col-md-6 col-lg-4 game").hide()
            .appendTo("#game-list").delay(index * 100).fadeIn();
    }

    //gets all platforms available from the API to put as options for platforms to hard code in later
    async function getPlatforms() {
        try {
            const response = await fetch(API_URL + "platforms?key=" + API_KEY);
            if (!response.ok) { throw new Error(response.status); }

            const data = await response.json();
            const results = data.results;

            results.forEach((platform) => {
                console.log(platform.name);
            });
        } catch (error) {
            console.error(error.message);
        }
    }

    //gets all of the stores in a set to hardcode in later
    async function getStores() {
        try {
            const response = await fetch("https://rawg.io/api/" + "stores?key=" + API_KEY);
            if (!response.ok) { throw new Error(response.status); }

            const data = await response.json();
            const results = data.results;

            results.forEach((platform) => {
                console.log(platform);
            });
        } catch (error) {
            console.error(error.message);
        }
    }

    //gets all genres available from the API to put as options to hard code in later
    async function getGenres() {
        try {
            const response = await fetch(API_URL + "genres?key=" + API_KEY);
            if (!response.ok) { throw new Error(response.status); }

            const data = await response.json();
            const results = data.results;

            results.forEach((genre) => {
                console.log(genre.name);
            });

        } catch (error) {
            console.error(error.message);
        }
    }

    function createURL(query, genreFilter, platformFilter) {
        let url = "";
        if (!(query === "")) {
            url = API_URL + "key=" + API_KEY + "&search=" + query + "&page_size=40";
            statusEl.text(`Searching for ${queryText}...`);
        }

        if (!(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter;
            statusEl.text(`Searching for ${platformText} games...`);
        }

        if (!(genreFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&genres=" + genreFilter;
            statusEl.text(`Searching for ${genreText} games...`);
        }

        if (!(genreFilter === "") && !(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter + "&genres=" + genreFilter;
            statusEl.text(`Searching for ${platformText} and ${genreText} games...`);
        }

        if (!(query === "") && !(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter + "&search=" + query;
            statusEl.text(`Searching for ${queryText} and ${platformText} games...`);
        }

        if (!(query === "") && !(genreFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&genres=" + genreFilter + "&search=" + query;
            statusEl.text(`Searching for ${queryText} and ${genreText} games...`);
        }

        if (!(query === "") && !(genreFilter === "") && !(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&genres=" + genreFilter + "&platforms=" + platformFilter + "&search=" + query;
            statusEl.text(`Searching for ${queryText} and ${genreText} and ${platformText} games...`);
        }

        if ((query === "") && (genreFilter === "") && (platformFilter === "")) {
            statusEl.text(`Searching for default or preferences...`);
        }

        return url;
    }
    //fetches games from the API. sets the url based on what the user put down and then fetches it.
    //it searches the first 3 pages of results where it then prints the games that have a metacritic rating to the console (so far)
    async function getGames(query, genreFilter, platformFilter) {
        statusEl.text("Loading games...");
        detailsButtonIndex = 0;

        $("#search-btn").attr("disabled", true);
        platformFilterEl.attr("disabled", true);
        genreFilterEl.attr("disabled", true);

        let url = "";

        if (isSearching == true) {
            //various if statements to update url to fetch
            url = createURL(query, genreFilter, platformFilter);
            //console.log(url);
        } else if (isSearching == false) {
            if (JSON.parse(localStorage.getItem("profile"))) {
                url = JSON.parse(localStorage.getItem("profile")).query; //loads preferences 
                console.log(url);
            } else {
                url = createURL(query, genreFilter, platformFilter);
                console.log(url);
            }
        }

        //if the url; i.e. if the input box or filters are empty, then return
        if (url === "") {
            statusEl.text("Couldn't load games, none of the fields were filled out...");
            enableButtons();
            return;
        }

        console.log("Search URL: " + url);

        try {
            let i = 0;
            const numPagesToSearch = 4;

            while (i < numPagesToSearch) {
                const response = await fetch(url); //fetches url based on what user put down

                if (!response.ok) {
                    throw new Error(response.status);
                }

                const search = await response.json();
                const results = search.results; //games are located in this results variable.

                //filters out games in the search results that don't have a metacritic rating
                for (let i = 0; i < results.length; i++) {
                    if (results[i].metacritic) {
                        games.push(results[i]);
                    }
                }

                if (search.next) {
                    url = search.next; //goes to the next url 
                    i++;
                } else {
                    break;
                }

            }

        } catch (error) {
            console.log("Couldn't load full search query: Server responded with " + error.message);
            statusEl.text("Couldn't load full search query: Server responded with " + error.message + " error");
            enableButtons();
            return;
        }

        console.log(games);

        if (games.length == 0) {
            statusEl.text("Couldn't find " + queryText + " based on query. Might not have metacritic rating");
        } else {
            statusEl.text("Successfully loaded games!");
        }

        displayGames();
        enableButtons();
    }

    function enableButtons() {
        $("#search-btn").attr("disabled", false);
        platformFilterEl.attr("disabled", false);
        genreFilterEl.attr("disabled", false);
    }

    $("#filter-btn").on("click", function () {
        console.log($("#filter").val().trim().toLowerCase());
    });

    $("#search-btn").on("click", function () {
        //get filters/and or search term to get query set up for searching
        statusEl.text("Loading games...");
        if (searchBar.val() === "") {
            query = "";
            console.log("No query in input box");
        } else {
            queryText = searchBar.val();
            query = searchBar.val().trim().toLowerCase().replaceAll(" ", "%");
            console.log(query);
        }

        if (!(platformFilter === "")) { console.log("Platform filter: " + platformFilter); }
        if (!(genreFilter === "")) { console.log("Genre filter: " + genreFilter); }
        if (platformFilter === "" && genreFilter === "") { console.log("No filters were selected"); }

        gameListEL.empty().show();
        games = [];
        isSearching = true;

        //gets the games based on the query
        getGames(query, genreFilter, platformFilter);
        searchBar.val("");
        genreFilterEl.val("");
        platformFilterEl.val("");

        genreFilter = ""
        platformFilter = "";
        console.log(genreFilter + " " + platformFilter);
        console.log(genreFilterEl.val() + " " + platformFilterEl.val());

    });

    platformFilterEl.on("change", function () {
        platformFilter = $(this).val().trim().toLowerCase().replaceAll(" ", "");
        platformText = $(this).find("option:selected").text();
        console.log(platformText);
    })

    genreFilterEl.on("change", function () {
        genreFilter = $(this).val().trim().toLowerCase().replaceAll(" ", "");
        genreText = $(this).find("option:selected").text();
    });

    //loads preferences. if no preferences are set, then load pc games by default.
    getGames("", "", "4");

});