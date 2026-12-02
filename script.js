const form = document.getElementById("searchForm");
const input = document.getElementById("searchInput");
const luckyBtn = document.getElementById("luckyBtn");

function searchGoogle() {
    const query = input.value.trim();

    if (query === "") {
        input.focus();
        return;
    }

    window.location.href =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    searchGoogle();
});

luckyBtn.addEventListener("click", function() {
    const query = input.value.trim();

    if (query === "") {
        input.focus();
        return;
    }

    window.location.href =
        "https://www.google.com/search?q=" +
        encodeURIComponent(query) +
        "&btnI=1";
});