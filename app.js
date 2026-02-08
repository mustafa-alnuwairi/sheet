let pro = document.querySelector(".products");
let searchInput = document.querySelector("input");

function init(url) {
    let r = new XMLHttpRequest();
    r.open("GET", url, true);

    r.onload = function () {
        if (r.status === 200) {
            let data = JSON.parse(r.responseText);
            let recipes = data.recipes;

            pro.innerHTML = "";

            recipes.forEach((p) => {
                let ingredients = p.ingredients.slice(0, 8).join(", ");
                pro.innerHTML += `
                    <div class="card">
                        <img src="${p.image}" alt="${p.name}">
                        <div class="card-content">
                            <h3>${p.name}</h3>
                            <p><strong>Ingredients:</strong> ${ingredients}</p>
                            <button>See Recipe ></button>
                        </div>
                    </div>
                `
            })
        }
    }

    r.send()
}

init("https://dummyjson.com/recipes")

searchInput.addEventListener("input", () => {
    let value = searchInput.value.trim();
    let newLink = `https://dummyjson.com/recipes/search?q=${value}`
    init(newLink);
});
