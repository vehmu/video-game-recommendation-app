// Loads navbar when the page is ready
$(document).ready(() => {
    $("#navbar").load("./navbar.html", function () {

        // Get the current page URL
        const page = window.location.href;

        // Check each navbar link
        $("#navbar .nav-link").each(function () {

            // Get the link without the "./"
            const link = $(this).attr("href").replace("./", "");

            // Highlight the link that matches the current page
            if (page.includes(link)) {
                $(this).removeClass("text-secondary");
                $(this).addClass("fw-bold text-white");
            }
        });
    });
});