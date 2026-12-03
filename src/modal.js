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
    const genres = currentGame.genres;
    const platforms = currentGame.parent_platforms;
    const stores = currentGame.stores;
    const metacriticRating = Number(currentGame.metacritic);
    const rating = Number(currentGame.rating);
    const ratingCount = Number(currentGame.reviews_count)
    let genresText = "";
    let platformText = "";
    let storesText = "";
    let esrbRatingText = "";
    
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
    $(".modal-body").append($("<div>").addClass("modal-text").text("Overall Rating: " + rating + " / 5 out of " + ratingCount + " reviews"));
    console.log(currentGame.title);
}
