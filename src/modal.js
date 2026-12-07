//this file is to specifically display info on the game in a custom made modal

// export function createModalEl() {
//     //clear modal-content div
//     $("div").remove(".modal-content");
//     const modalEl = $("#modal");
//     const modalContent = $("<div>").addClass("modal-dialog").append($("<div>").addClass("modal-content"));
//     const moodalHeader = $("<div>")
//         .addClass("modal-header")
//         .append(
//         $("<h1>")
//             .addClass("modal-title fs-5")
//             .attr("id", "modal-label")
//             .text("game name"),
//         $("<button>")
//             .addClass("btn-close")
//             .attr("data-bs-dismiss", "modal")
//             .attr("aria-label", "Close"),
//         ); //header and button

//     const modalBody = $("<div>")
//         .addClass("modal-body")
//         .append($("<span>").text(...''));

//     const modalFooter = $("<div>")
//         .addClass("modal-footer")
//         .append(
//         $("<button>")
//             .addClass("btn btn-secondary")
//             .attr("data-bs-dismiss", "modal")
//             .text("Close"),
//         );
//     modalContent.append(moodalHeader, modalBody, modalFooter).appendTo(modalEl);
// }

//ultimately just used the bootstrap info card instead of creating one from scratch and change the elements from the premade modal. The background
//was getting messed up whenever I tried making it with jQuery so... yeah.
export function changeModalInfo(button, currentGame) {
    $(".modal-body").empty(); //clears it of any elements before doing so.
    button.toggleClass("pressed");
    
    //variables
    let genres; 
    let stores;
    let platforms;
    let rating;
    let ratingCount;
    let genresText = "";
    let platformText = "";
    let storesText = "";
    let esrbRatingText = "";
    let metacriticRating;

    //genres
    if (currentGame.genres) {
        genres = currentGame.genres;
    } else {
        genres = null;
        genresText = "No genres listed";
    }
    
    //platforms
    if (currentGame.platforms) {
        platforms = currentGame.parent_platforms;
    } else {
        platforms = null;
        platformText = "No platforms listed";
    }
    
    //stores
    if(currentGame.stores) {
        stores = currentGame.stores;
    } else {
        stores = null;
        storesText = "No stores listed";
    }


    //rating from users
    if (currentGame.rating) {
        rating = Number(currentGame.rating);
    } else {
        rating = null;
    }

    //metacritic rating
    //we have this here since we are guaranteed to have a metacritic rating based on our app but just in case this is checked
    if(currentGame.metacritic) {
        metacriticRating = Number(currentGame.metacritic)
    } else {
        metacriticRating = "No metacritic rating listed";
    }


    //review counts
    if(currentGame.reviews_count) {
        ratingCount = Number(currentGame.reviews_count)
    } else {
        ratingCount = null;
    }

    //esrb_rating
    if(currentGame.esrb_rating) {
        esrbRatingText = currentGame.esrb_rating.name;
    } else {
        esrbRatingText = "Rating not listed"
    }

    //checks through if it has platforms, genres, and stores and adds them to their respective text variables
    if(platforms) {
        for(let i = 0; i < platforms.length; i++) {
            platformText += platforms[i].platform.name + ", ";
        }
    }

    if(stores) {
        for(let i = 0; i < stores.length; i++) {
            storesText += stores[i].store.name + ", ";
        }
    }

    if (genres) {
        for(let i = 0; i < genres.length; i++) {
            genresText += genres[i].name + ", ";
        }
    }

    //add information to the modal based on the game selected
    $(".modal-title").text(currentGame.name + ` (${currentGame.released.substring(0,4)})`);
    $(".modal-body").append($("<div>").addClass("modal-text").text("Genres: " + genresText.substring(0, genresText.length - 2)));
    $(".modal-body").append($("<div>").addClass("modal-text").text("Platforms: " + platformText.substring(0, platformText.length - 2)));
    $(".modal-body").append($("<div>").addClass("modal-text").text("Stores: " + storesText.substring(0, storesText.length - 2)));
    $(".modal-body").append($("<div>").addClass("modal-text").text("Metacritic Rating: " + metacriticRating + " / 100"));

    if(rating && ratingCount) {
        $(".modal-body").append($("<div>").addClass("modal-text").text("Overall Rating: " + rating + " / 5 out of " + ratingCount + " reviews"));
    } else {
        $(".modal-body").append($("<div>").addClass("modal-text").text("Overall Rating: None Listed"));
    }
    
    $(".modal-body").append($("<div>").addClass("modal-text").text("ESRB Rating: " + esrbRatingText));
}

export function displayEditInfo(game, index) {
    $("#game-title").text(game.name + ` (${game.releaseDate.substring(0, 4)})`);

    //deals with setting the status. makes sure it sets the status for the game properly in the modald
    const selectOptions = $("#game-status-options");
    const status = game.status;
    if(status.inProgress === true) {
        selectOptions.val(0);
    } else if (status.isCompleted === true) {
        selectOptions.val(1);
    } else if (status.started === true) {
        selectOptions.val(2);
    } else {
        selectOptions.val(3);
    }

    $("#hour-input").val(game.hoursPerWeek);
    $("#notes-input").val(game.notes);
    $("#rating-input").val(game.personalRating);
    $("#review-input").val(game.review);
}