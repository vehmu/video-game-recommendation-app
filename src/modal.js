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
//was getting messed up whenever I tried making it with jQuery so...
export function changeModalInfo(button, currentGame) {
    button.toggleClass("pressed");
    // const genres = currentGame.genres;
    // const platforms = currentGame.platforms;
    // const stores = currentGame.stores;
    // const metacriticRating = currentGame.metacritic;
    $(".modal-title").text(currentGame.name);
    console.log(currentGame.title);
}
