$(function() {
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let likedGames = getLikedGames();

    //retrieves liked games from local storage
    function getLikedGames() {
        if (JSON.parse(localStorage.getItem("likedGames")) === 0)
            return [];
        else
            return JSON.parse(localStorage.getItem("likedGames"));
    }

    //displays all liked games
    function displayLikedGames() {
        $("#game-list").empty();

        if(likedGames) {
            likedGames.forEach((game, index) => {
                createProfileEl(game, index);
            });

            if (likedGames.length === 0) {
                $("#game-list").text("No liked games yet.");
            }
        } else {
            $("#game-list").text("Like a game for it to display here.");
        }


    }

    //these cards will be similar to the search ones but will have some differences,
    //and have a modal as well for notes, goals, achievement hunting, whatever...
    function createProfileEl(game, index) {
        const bgImage = game.backgroundImageURL;
        let gameReleasedDate = "";

        //creates the card
        const card = $("<div>").addClass("card border-0 w-100 vh-100 overflow-hidden");

        //gets the release year
        if (game.releaseDate) {
            gameReleasedDate = game.releaseDate.substring(0, 4);
        } else {
            gameReleasedDate = "No Released Date";
        }

        //removes the game from the library
        const removeButton = $("<button>").attr("type", "button")
            .addClass("btn like-button")
            .text("Remove from Library")
            .on("click", function() {
                likedGames.splice(index, 1);
                localStorage.setItem("likedGames", JSON.stringify(likedGames));
                displayLikedGames();
            });

        const trackGameButton = $("<button>").attr("type", "button")
            .addClass("btn details-button")
            .text("Remove from Library")
            .on("click", function() {
                //pulls up modal for keeping track of stuff in the game.
            });

        //button container
        const buttons = $("<div>")
            .addClass("d-flex gap-2 align-right position-absolute float-right justify-content-right buttons")
            .css("right", "0")
            .css("bottom", "0")
            .css("padding", "1.5em")
            .append(trackGameButton, removeButton);

        //creates the background image
        const bgLayer = $("<div>").addClass("bg-image")
            .css("background-image", `url(${bgImage})`);

        //creates the card body
        const cardBody = $("<div>").addClass("card-body d-flex flex-column");

        cardBody.append(
            $("<h2>").addClass("card-title text-white me-auto fw-bold")
                .css("background", "black").text(game.name),
            $("<h5>").addClass("text-white me-auto")
                .css("background", "black").text(gameReleasedDate),
            buttons
        ).css("z-index", "1");

        //adds the card to the page
        $("<div>").append(card.append(bgLayer, cardBody))
            .addClass("col-md-6 col-lg-4 game").hide()
            .appendTo("#game-list").delay(index * 100).fadeIn();
    }

    displayLikedGames();
});