const searchInput = document.getElementById("wrriting-in-search");

const mangaElements = document.getElementsByClassName("pointer");

let mangaArray = [];

for (let i = 0; i < mangaElements.length; i++) {
    mangaArray.push(mangaElements[i]);
}

searchInput.addEventListener("input", function() {

    let searchValue = searchInput.value.toLowerCase();

    for (let i = 0; i < mangaArray.length; i++) {

        let mangaName = mangaArray[i].textContent.toLowerCase();

        if (mangaName.includes(searchValue)) {
            mangaArray[i].style.display = "";
        } else {
            mangaArray[i].style.display = "none";
        }

    }

});