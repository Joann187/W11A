
// Retrieve the array from the cookie
function getSelections() {

    let cookies = document.cookie.split("; ");

    for (let cookie of cookies) {
        if (cookie.startsWith("selection=")) {
            let data = decodeURIComponent(cookie.substring(10));
            let parsedData = JSON.parse(data);

            return Array.isArray(parsedData)
                ? parsedData
                : [parsedData];
        }
    }

    return [];
}

// Store the selected foods in an array
let selections = getSelections();

// Select the HTML container
let container = document.getElementById("selection");

// Display all selected foods
function displaySelections() {

    // Clear the previous content
    container.innerHTML = "";

    // Check if the array is empty
    if (selections.length === 0) {
        container.innerText =
            "No food selected. Please return to the home page.";
        return;
    }

    // Loop through the selected foods
    selections.forEach(function (food, index) {

        container.insertAdjacentHTML("beforeend", `
            <article>
                <img src="${food.image_url}" alt="${food.name}">
                <h2>${food.name}</h2>
                <p>${food.description}</p>
                <button class="delete" data-index="${index}">
                    Delete
                </button>
            </article>
        `);
    });

    // Add event listeners to all Delete buttons
    document.querySelectorAll(".delete").forEach(function (button) {

        button.addEventListener("click", function () {

            let index = Number(button.dataset.index);

            // Remove the selected item from the array
            selections.splice(index, 1);

            if (selections.length === 0) {

                // Delete the cookie when the array is empty
                document.cookie =
                    "selection=; path=/; max-age=0";

            } else {

                // Update the cookie with the remaining items
                document.cookie = "selection=" +
                    encodeURIComponent(JSON.stringify(selections)) +
                    "; path=/; max-age=86400";
            }

            // Refresh the displayed selections
            displaySelections();
        });
    });
}

// Display the selections when the page loads
displaySelections();

