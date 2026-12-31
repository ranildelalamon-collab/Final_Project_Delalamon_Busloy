
// ===== COLLECTION PRODUCTS =====

let collectionProducts = [
    // LIVING ROOM
    { name: "LIVORA Haven Sofa", category: "Living Room", description: "Modern 3-seater sofa with comfortable cushioning.", price: 18500, status: "Available" },
    { name: "LIVORA Elise Accent Chair", category: "Living Room", description: "Elegant accent chair for cozy seating.", price: 7250, status: "Available" },
    { name: "LIVORA Oak Coffee Table", category: "Living Room", description: "Simple wooden centerpiece.", price: 5800, status: "Available" },
    { name: "LIVORA Forma TV Console", category: "Living Room", description: "Media cabinet with storage.", price: 9500, status: "Available" },
    { name: "LIVORA Heritage Bookshelf", category: "Living Room", description: "Shelving for books and decor.", price: 8200, status: "Available" },
    { name: "LIVORA Solace Side Table", category: "Living Room", description: "Compact side table.", price: 3250, status: "Available" },

    // DINING ROOM
    { name: "LIVORA Alder Dining Table", category: "Dining Room", description: "Wooden table for family meals.", price: 16500, status: "Available" },
    { name: "LIVORA Milan Dining Chair", category: "Dining Room", description: "Comfortable chair with a clean design.", price: 3200, status: "Available" },
    { name: "LIVORA Camden Dining Bench", category: "Dining Room", description: "Versatile wooden bench.", price: 5500, status: "Available" },
    { name: "LIVORA Hudson Sideboard", category: "Dining Room", description: "Dining storage cabinet.", price: 12800, status: "Available" },
    { name: "LIVORA Loft Bar Stool", category: "Dining Room", description: "Elevated seating.", price: 2850, status: "Available" },
    { name: "LIVORA Vitrine Display Cabinet", category: "Dining Room", description: "Display cabinet.", price: 14500, status: "Available" },

    // BEDROOM
    { name: "LIVORA Serenity Queen Bed", category: "Bedroom", description: "Queen bed frame.", price: 21500, status: "Available" },
    { name: "LIVORA Nook Bedside Table", category: "Bedroom", description: "Bedside storage.", price: 3850, status: "Available" },
    { name: "LIVORA Aria Wardrobe", category: "Bedroom", description: "Clothing storage.", price: 17800, status: "Available" },
    { name: "LIVORA Harper Dresser", category: "Bedroom", description: "Drawer storage.", price: 8900, status: "Available" },
    { name: "LIVORA Belle Vanity Table", category: "Bedroom", description: "Grooming table.", price: 10500, status: "Available" },
    { name: "LIVORA Willow Bedroom Bench", category: "Bedroom", description: "Bedroom seating.", price: 5200, status: "Available" },

    // OFFICE ROOM
    { name: "LIVORA Axis Office Desk", category: "Office Room", description: "Desk for work and study.", price: 8500, status: "Available" },
    { name: "LIVORA Prestige Executive Chair", category: "Office Room", description: "Upholstered office chair.", price: 7800, status: "Available" },
    { name: "LIVORA Archive Filing Cabinet", category: "Office Room", description: "Document storage.", price: 6500, status: "Available" },
    { name: "LIVORA Ledger Bookshelf", category: "Office Room", description: "Shelving for books and work materials.", price: 9200, status: "Available" },
    { name: "LIVORA Focus Desk Lamp", category: "Office Room", description: "Adjustable desk lighting.", price: 1850, status: "Available" },
    { name: "LIVORA Metro Drawer Cabinet", category: "Office Room", description: "Compact office storage.", price: 4800, status: "Not Available" }
];


// ===== DISPLAY COLLECTION =====

function displayCollection() {

    let tableBody = document.getElementById("collectionTableBody");
    let searchInput = document.getElementById("collectionSearch");
    let categorySelect = document.getElementById("collectionCategory");
    let count = document.getElementById("collectionCount");
    let emptyMessage = document.getElementById("collectionEmpty");

    if (!tableBody) {
        return;
    }

    let searchValue = searchInput ? searchInput.value.toLowerCase() : "";
    let categoryValue = categorySelect ? categorySelect.value : "All";

    tableBody.innerHTML = "";

    let filteredProducts = collectionProducts.filter(function(product) {

        let matchesSearch = product.name.toLowerCase().includes(searchValue);
        let matchesCategory = categoryValue === "All" || product.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    filteredProducts.forEach(function(product, index) {

        let row = document.createElement("tr");

        let statusClass = product.status === "Available"
            ? "status-available"
            : "status-unavailable";

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${product.name}</td>
            <td>${product.category}</td>
            <td>${product.description}</td>
            <td>₱${product.price.toLocaleString("en-PH")}</td>
            <td>
                <span class="${statusClass}">
                    ${product.status}
                </span>
            </td>
            <td><button type="button" class="table-wishlist-button" data-wishlist-name="${product.name}" aria-label="Add to wishlist" aria-pressed="false">♡</button></td>
        `;

        // MAKE TABLE ROW CLICKABLE
        row.addEventListener("click", function() {
            window.location.href = "products.html?search=" +
                encodeURIComponent(product.name);
        });

        const wishlistButton = row.querySelector(".table-wishlist-button");
        wishlistButton.addEventListener("click", function(event) {
            event.stopPropagation();
            toggleWishlist(product.name);
        });
        tableBody.appendChild(row);
    });
    if (typeof updateWishlistButtons === "function") updateWishlistButtons();

    if (count) {
        count.textContent = filteredProducts.length + " products found";
    }

    if (emptyMessage) {
        emptyMessage.style.display =
            filteredProducts.length === 0 ? "block" : "none";
    }
}


// ===== SEARCH =====

let collectionSearchInput = document.getElementById("collectionSearch");

if (collectionSearchInput) {
    collectionSearchInput.addEventListener("input", displayCollection);
}


// ===== CATEGORY FILTER =====

let collectionCategory = document.getElementById("collectionCategory");

if (collectionCategory) {
    collectionCategory.addEventListener("change", displayCollection);
}


// ===== INITIAL DISPLAY =====

displayCollection();
