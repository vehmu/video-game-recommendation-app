import { displayEditInfo } from "./modal.js";
$(function() {
    let selectedIndex = 0;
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
                $("<div>").addClass("text-center mt-5").text("No liked games in your library").appendTo("body");
                //$("#game-list").text("No liked games yet.");
            }
        } else {
            $("<div>").addClass("text-center mt-5").text("Like a game for it to display here").appendTo("body");
            //$("#game-list").text("Like a game for it to display here.");
        }


    }

    //these cards will be similar to the search ones but will have some differences,
    //and have a modal as well for notes, goals, achievement hunting, whatever...
    function createProfileEl(game, index) {
        const bgImage = game.backgroundImageURL;
        let gameReleasedDate = "";

        //creates the card
        const card = $("<div>").addClass("card border-0 w-100 vh-100 overflow-hidden").data("index", index);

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

        const trackGameButton = $("<button>").attr("type", "button").attr("data-bs-toggle", "modal").attr("data-bs-target", "#edit-modal")
            .addClass("btn details-button").data("index", index)
            .text("Track Game")
            .on("click", function() {
                //pulls up modal for keeping track of stuff in the game.
                const currentGame = getLikedGames()[index];
                console.log(currentGame);
                selectedIndex = index;
                displayEditInfo(currentGame, index);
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

    displayLikedGames(); //displays liked games when page is loaded

    $("#game-status-options").on("click", function() {
        console.log(getLikedGames()[selectedIndex].status);
        const arr = getLikedGames();
        console.log(arr);

        //not the best way of doing this I know...

        switch($("option:selected").text()) {
            case "In Progress":
                arr[selectedIndex].status["inProgress"] = true;
                arr[selectedIndex].status["isCompleted"] = false;
                arr[selectedIndex].status["started"] = false;  
                break;
            case "Started":
                arr[selectedIndex].status["started"] = true;
                arr[selectedIndex].status["inProgress"] = false;
                arr[selectedIndex].status["isCompleted"] = false;  
                break;
            case "Completed":
                arr[selectedIndex].status["started"] = false;
                arr[selectedIndex].status["inProgress"] = false;
                arr[selectedIndex].status["isCompleted"] = true;
                break;
            default:
                break;
        }

        localStorage.setItem("likedGames", JSON.stringify(arr));
    });

    //probably not the most ideal thing with input for number checks, but it works.
    $("#hour-input").on("input", function() {
        console.log($(this).val());
        const arr = getLikedGames();
        const currHours = Number($(this).val());
        if (currHours < 0 || currHours > 60)  {
            $(this)[0].setCustomValidity("Rating must be between 0 and 60.");
            $(".modal-body").find("#hour-feedback.invalid-feedback").fadeIn().delay(2000).fadeOut();
            console.log($(this).val() + " is not valid");
            return;
        }
        arr[selectedIndex].hoursPerWeek = Number($(this).val());
        localStorage.setItem("likedGames", JSON.stringify(arr));
        console.log("Changed hours completed box and updated local storage");
    });

    $("#notes-input").on("input", function() {
        const arr = getLikedGames();
        arr[selectedIndex].notes = $(this).val();
        localStorage.setItem("likedGames", JSON.stringify(arr));
        console.log("Input change in notes section");
    });

    $("#rating-input").on("input", function() {
        const arr = getLikedGames();
        const currRating = Number($(this).val());
        if (currRating < 0 || currRating > 5) {
            $(this)[0].setCustomValidity("Rating must be between 0 and 5.");
            console.log($(".modal-body").find(".invalid-feedback"));
            $(".modal-body").find("#rating-feedback.invalid-feedback").fadeIn().delay(2000).fadeOut();
            console.log($(this).val() + " is not valid");
            return;
        }
        arr[selectedIndex].personalRating = currRating;
        localStorage.setItem("likedGames", JSON.stringify(arr));
    });

    $("#review-input").on("input", function() {
        const arr = getLikedGames();
        arr[selectedIndex].review = $(this).val();
        localStorage.setItem("likedGames", JSON.stringify(arr));
        console.log("Input change in review section");
    });
});