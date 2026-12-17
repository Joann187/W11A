
// Create three food objects
const pizza = {
    name: "Pizza",
    description: "Delicious pizza with cheese and pepperoni.",
    image_url: "../images/pizza.jpg"
};

const burger = {
    name: "Burger",
    description: "Juicy burger with fresh vegetables.",
    image_url: "../images/burger.jpg"
};

const sushi = {
    name: "Sushi",
    description: "Japanese sushi with fresh ingredients.",
    image_url: "../images/sushi.jpg"
};

// Function to save the selected food in a cookie
function saveSelection(food) {

    // Convert the object into a JSON string
    let jsonData = JSON.stringify(food);

    // Store the JSON string in a cookie
    document.cookie = "selection=" +
        encodeURIComponent(jsonData) +
        "; path=/; max-age=86400";

    // Display a confirmation message
    document.getElementById("message").innerText =
        "You selected " + food.name + "!";
}

// Pizza click event
document.getElementById("pizza").addEventListener("click", function () {
    saveSelection(pizza);
});

// Burger click event
document.getElementById("burger").addEventListener("click", function () {
    saveSelection(burger);
});

// Sushi click event
document.getElementById("sushi").addEventListener("click", function () {
    saveSelection(sushi);
});

// Retrieve the existing selections
function getSelections() {

    let cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("selection=")) {
            let data = decodeURIComponent(cookie.substring(10));
            let parsedData = JSON.parse(data);

            // Support the previous single-object cookie
            return Array.isArray(parsedData)
                ? parsedData
                : [parsedData];
        }
    }

    return [];
}

// Add a new food to the array
function saveSelection(food) {

    let selections = getSelections();

    // Add the selected food
    selections.push(food);

    // Convert the array to JSON and update the cookie
    document.cookie = "selection=" +
        encodeURIComponent(JSON.stringify(selections)) +
        "; path=/; max-age=86400";

    document.getElementById("message").innerText =
        food.name + " added to your selections!";
}

