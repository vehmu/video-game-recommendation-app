$(function() {
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setUpProfileButton = $("#home-setup-button"); //toggles the form
    
    //form elements
    const formEl = $("#form");
    const nameEl = $("#name");
    const emailEl = $("#email");
    const platformSelectEl = $("#platform-select");
    const genreSelectEl = $("#genre-select");
    const storeSelectEl = $("#store-select");
    const submitButton = $("#submit-button");

    const statusEl = $(".status-container")
    const statusTextEl = $(".status");

    formEl.hide(); //hides the form

    submitButton.on("click", function(event) {
        event.preventDefault();
    });

    setUpProfileButton.on("click", function() {
        formEl.slideToggle();

    });

    

    


});