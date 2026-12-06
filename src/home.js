import { API_KEY } from './config.js'; //PUT API KEY IN THIS CONFIG FILE.

$(function() {
    $.fx.off = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setUpProfileButton = $("#home-setup-button"); //toggles the form
    
    //form elements
    const formContainerEl = $("#form-container");
    const form = $("#form");
    const nameEl = $("#name");
    const emailEl = $("#email");
    const platformSelectEl = $("#platform-select");
    const genreSelectEl = $("#genre-select");
    const storeSelectEl = $("#store-select");
    const submitButton = $("#submit-button");

    const statusEl = $(".status-container")
    const statusTextEl = $("#status-text");

    formContainerEl.hide(); //hides the form
    statusEl.hide(); //hides the status element with the text

    form.on("submit", function(event) {
        event.preventDefault();

        const name = nameEl.val().trim();
        const email = emailEl.val().trim().toLowerCase();

        checkOption(platformSelectEl);
        checkOption(genreSelectEl);
        checkOption(storeSelectEl);

        const valid = this.checkValidity();

        if(!valid) {
            $(this).addClass("was-validated").find(":invalid").first().trigger("focus");
            console.log(valid);
            return;
        } else {

            //form is valid, therefore toggle the form
            formContainerEl.slideToggle();
            console.log(valid);

            const profile = {
                name: name,
                email: email,
                preferredPlatforms: platformSelectEl.val(),
                preferredGenres: genreSelectEl.val(),
                preferredStores: storeSelectEl.val(),
                query: "",
            } 

            console.log(profile);

            //checks if there's a profile in local storage already. if not, store it in localstorage. if it is, then replace it.
            if(!localStorage.getItem("profile")) {
                localStorage.setItem("profile", JSON.stringify(profile));
            } else {
                localStorage.removeItem("profile")
                localStorage.setItem("profile", JSON.stringify(profile));
            }

            console.log(JSON.parse(localStorage.getItem("profile")).name);

            //fade in message status bar
            statusTextEl.text(`STATUS: Successfully set up profile for ${name}`);
            statusEl.stop(true, true).fadeIn().delay(2000).fadeOut();
            displayProfileChanges();

            
            if(localStorage.getItem("profile")) {
                const profile = JSON.parse(localStorage.getItem("profile"));
                if(profile) {
                    profile.query = createRecommendationQuery();

                    localStorage.setItem("profile", JSON.stringify(profile));
                    console.log(JSON.parse(localStorage.getItem("profile")).query);
                }
            }
        }
    });

    setUpProfileButton.on("click", function() {
        formContainerEl.slideToggle();
    });

    function checkOption(selection) {
        const selected = selection.val().length;

        if (selected == 0) {
            selection[0].setCustomValidity('Please select at least 1 option');
        } else {
            selection[0].setCustomValidity("");
        }
    }

    function displayProfileChanges() {
        if (localStorage.getItem("profile")) {
            $("#home-setup-button").text("View Library");
            $("#home-setup-button").off("click");
            $("#home-setup-button").on("click", function() {
                window.open("./profile.html", "_self");
            });
        }
    }

    function createRecommendationQuery() {
        let url = `https://rawg.io/api/games?key=${API_KEY}`;
        const currProfile = JSON.parse(localStorage.getItem("profile"));

        if(currProfile) {
            const prefGenres = currProfile.preferredGenres;
            const prefPlatforms = currProfile.preferredPlatforms;
            const prefStores = currProfile.preferredStores;

            prefGenres.forEach(genreValue => {
                url +="&genres=" + genreValue
            });

            prefPlatforms.forEach(platformValue => {
                url +=  "&platforms=" + platformValue;
            });

            prefStores.forEach(storeValue => {
                url += "&stores=" + storeValue;
            });

        } else {
            return;
        }

        return url;
    }

    displayProfileChanges();
    
});