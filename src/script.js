import { API_KEY } from './config.js'; //PUT API KEY IN THIS CONFIG FILE.

$(function () {
    let query = "";
    let genreFilter = "";
    let platformFilter = "";
    let games = [];
    let likedGames = JSON.parse(localStorage.getItem("likedGames")) || [];
    console.log(query + " " + genreFilter + " " + platformFilter);
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const API_URL = "https://rawg.io/api/games?";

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
    displayLikedGames();

    games.forEach((game) => {
        console.log(game.name);
        createGameElement(game);
    });

    $("#profile").show();
}

    function createGameElement(game) {
        //create one game element
        const card = $("<div>").addClass("card h-100 border-0");
        
        const likeButton = $("<button>").attr("type", "button")
    .addClass("btn like-button")
    .text(likedGames.some((g) => g.id === game.id) ? "❤" : "♡")
    .on("click", () => {

        let index = likedGames.findIndex((g) => g.id === game.id);

        if (index === -1) {
            likedGames.push(game);
            likeButton.text("❤");
        } else {
            likedGames.splice(index, 1);
            likeButton.text("♡");
        }

        localStorage.setItem("likedGames", JSON.stringify(likedGames));
        displayLikedGames();
    });

        const detailsButton = $("<button>").attr("type", "button")
        .addClass("btn details-button")
        .text("Details")
        .on("click", () => {
            console.log("details button clicked");
            //TODO: Show modal of image, info, etc   
        }); 

        const buttons = $("<div>").addClass("d-flex gap-3 float-right").append(likeButton, detailsButton);
        const cardBody = $("<div>").addClass("card-body d-flex flex-column").append(
            $("<img>").addClass("card-image").attr("src", game.background_image),
            $("<h3>").addClass("card-title text-black").text(game.name), 
            $("<p>").addClass("text-grey me-auto").text(game.released.substring(0, 4)),
            buttons
        );

        $("<div>").append(card.append(cardBody))
        .addClass("col-md-6 col-lg-4")
        .appendTo("#game-list");
    }

    //gets all platforms available from the API to put as options for platforms to hard code in later
    async function getPlatforms() {
        try {
            const response = await fetch(API_URL + "platforms?key=" + API_KEY);
            if(!response.ok) { throw new Error(response.status); }

            const data = await response.json();
            const results = data.results;

            results.forEach((platform) => {
                console.log(platform.name);
            });
        } catch (error) {
            console.error(error.message);
        }  
    }
    //gets all genres available from the API to put as options to hard code in later
    async function getGenres() {
        try {
            const response = await fetch(API_URL + "genres?key=" + API_KEY);
            if(!response.ok) { throw new Error(response.status); }

            const data = await response.json();
            const results = data.results;

            results.forEach((genre) => {
                console.log(genre.name);
            });

        } catch (error) {
            console.error(error.message);
        }
    }

    //fetches games from the API. sets the url based on what the user put down and then fetches it.
    //it searches the first 3 pages of results where it then prints the games that have a metacritic rating to the console (so far)
    //TODO: make a game element (grid element and possibly modal?) with picture, title, add to library button, etc.
    async function getGames(query, genreFilter, platformFilter) {
        let url = "";
        
        //various if statements to update url to fetch
        if(!(query === "")) {
            url = API_URL + "key=" + API_KEY + "&search=" + query + "&page_size=40";
        } 
        
        if (!(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter;
        } 

        if(!(genreFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&genres=" + genreFilter;
        }
        
        if (!(query === "") && !(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter + "&search=" + query;
        }

        if (!(query === "") && !(genreFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&genres=" + genreFilter + "&search=" + query;
        }
        
        if (!(genreFilter === "") && !(platformFilter === "")) {
            url = API_URL + "key=" + API_KEY + "&platforms=" + platformFilter + "&genres=" + genreFilter;
        }

        //if the url; i.e. if the input box or filters are empty, then return
        if (!url) {
            statusEl.text("Couldn't load games, none of the fields were filled out...");
            return;
        }

        console.log("Search URL: " + url);

        try {
            let i = 0;
            const numPagesToSearch = 3;
            
            while(i < numPagesToSearch) {
                const response = await fetch(url); //fetches url based on what user put down
                
                if (!response.ok) {
                    throw new Error(response);
                }     

                const search = await response.json();
                const results = search.results; //games are located in this results variable.

                //filters out games in the search results that don't have a metacritic rating
                for (let i = 0; i < results.length; i++) {
                    if(results[i].metacritic != null) {
                        games.push(results[i]);
                    } 
                }
                
                url = search.next; //goes to the next url 
                i++;
            }
            
        } catch (error) {
            console.log(error.message);
        }

        console.log(games);
        statusEl.text("Successfully loaded games!");
        displayGames();
    }

    $("#filter-btn").on("click", function() {
        console.log($("#filter").val().trim().toLowerCase());
    });

    $("#search-btn").on("click", function() {
        //get filters/and or search term to get query set up for searching
        
        if(searchBar.val() === "") {
            query = "";
            console.log("No query in input box");
        } else {
            query = searchBar.val().trim().toLowerCase().replaceAll(" ", "%");
            console.log(query);
        }
        
        if(!(platformFilter === "")) { console.log("Platform filter: " + platformFilter); }
        if(!(genreFilter === "" )) { console.log("Genre filter: " + genreFilter); }
        if(platformFilter === "" && genreFilter === "") { console.log("No filters were selected"); }

        gameListEL.empty().show();
        games = [];
        statusEl.text("Loading games...");
        $("#profile").hide();

        //resets filter elements so user can select them again.
        genreFilterEl.val("");
        platformFilterEl.val("");

        //gets the games based on the query
        getGames(query, genreFilter, platformFilter);
        
    });

    platformFilterEl.on("click", ".platform-option", function() {
        //console.log($(this).val());
        platformFilter = $(this).val().trim().toLowerCase().replaceAll(" ", "");
    })

    genreFilterEl.on("click", ".genre-option", function () {
        //console.log($(this).val());
        genreFilter = $(this).val().trim().toLowerCase().replaceAll(" ", "");
    });


    //loads pc games first
    getGames("", "", "4");
});