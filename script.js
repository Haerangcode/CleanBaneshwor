
let records = [];
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
let addedRecords = JSON.parse(localStorage.getItem("addedRecords")) || [];

const container = document.getElementById("recordsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const summary = document.getElementById("summary");
const reportForm = document.getElementById("reportForm");
const formMessage = document.getElementById("formMessage");

const displayRecords = (data) => {
    container.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p>No records found.</p>";
        return;
    }

    data.forEach(record => {
        const card = document.createElement("article");
        card.className = "record-card";

        const isFavourite = favourites.includes(record.id);

        card.innerHTML = `
            <h3>${record.household}</h3>
            <p><strong>Area:</strong> ${record.area}</p>
            <p><strong>Category:</strong> ${record.category}</p>
            <p><strong>Collection:</strong> ${record.collectionDays}</p>
            <p><strong>Collection Time:</strong> ${record.collectionTime || "Not provided"}</p>
            <p><strong>Monthly Fee:</strong> NPR ${record.fee}</p>
            <p><strong>Waste Separated:</strong> ${record.separatedWaste}</p>
            <button data-id="${record.id}">
                ${isFavourite ? "❤️ Saved" : "♡ Add to Favourites"}
            </button>
        `;

        container.appendChild(card);
    });
};

const updateDisplay = () => {
    const search = searchInput.value.toLowerCase();

    let filtered = records.filter(record =>
        record.household.toLowerCase().includes(search) ||
        record.area.toLowerCase().includes(search) ||
        record.category.toLowerCase().includes(search)
        || record.collectionDays.toLowerCase().includes(search)
    );

    if (categoryFilter.value !== "all") {
        filtered = filtered.filter(record =>
            record.category === categoryFilter.value
        );
    }

    if (sortSelect.value === "low") {
        filtered.sort((a, b) => a.fee - b.fee);
    }

    if (sortSelect.value === "high") {
        filtered.sort((a, b) => b.fee - a.fee);
    }

    const totalFee = filtered.reduce(
        (total, record) => total + Number(record.fee), 0
    );

    summary.textContent =
        `Showing ${filtered.length} records | Total monthly fees: NPR ${totalFee}`;

    displayRecords(filtered);
};

const updateCategories = () => {
    const selected = categoryFilter.value;

    categoryFilter.innerHTML =
        '<option value="all">All Categories</option>';

    const categories = [
        ...new Set(records.map(({ category }) => category))
    ];

    categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });

    categoryFilter.value = categories.includes(selected) ? selected : "all";
};

searchInput.addEventListener("input", updateDisplay);
categoryFilter.addEventListener("change", updateDisplay);
sortSelect.addEventListener("change", updateDisplay);

container.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    const id = Number(button.dataset.id);

    if (favourites.includes(id)) {
        favourites = favourites.filter(item => item !== id);
    } else {
        favourites.push(id);
    }

    localStorage.setItem("favourites", JSON.stringify(favourites));
    updateDisplay();
});

const formFields = ["name", "area", "category", "days", "time", "fee"];

formFields.forEach(id => {
    const field = document.getElementById(id);
    const error = document.createElement("small");

    error.className = "field-error";
    error.style.color = "red";
    error.style.display = "block";

    field.insertAdjacentElement("afterend", error);

    field.addEventListener("input", () => error.textContent = "");
    field.addEventListener("change", () => error.textContent = "");
});

reportForm.addEventListener("submit", event => {
    event.preventDefault();

    let valid = true;

    formFields.forEach(id => {
        const field = document.getElementById(id);
        const error = field.nextElementSibling;

        if (!field.value.trim()) {
            error.textContent = "This field is required.";
            valid = false;
        } else {
            error.textContent = "";
        }
    });

    const fee = Number(document.getElementById("fee").value);

    if (document.getElementById("fee").value.trim() === "" ||
        !Number.isFinite(fee) || fee < 0) {
        document.getElementById("fee").nextElementSibling.textContent =
            "Enter a valid fee of 0 or more.";
        valid = false;
    }

    if (!valid) {
        formMessage.textContent = "Please correct the errors above.";
        formMessage.style.color = "red";
        return;
    }

    const newRecord = {
        id: Date.now(),
        household: document.getElementById("name").value.trim(),
        area: document.getElementById("area").value.trim(),
        category: document.getElementById("category").value,
        collectionDays: document.getElementById("days").value.trim(),
        collectionTime: document.getElementById("time").value,
        fee: fee,
        separatedWaste: "Not provided"
    };

    addedRecords.push(newRecord);
    localStorage.setItem("addedRecords", JSON.stringify(addedRecords));

    records.push(newRecord);

    updateCategories();
    updateDisplay();

    formMessage.textContent = "Information added successfully!";
    formMessage.style.color = "green";

    reportForm.reset();
});

fetch("data.json")
    .then(response => {
        if (!response.ok) throw new Error("Data loading failed");
        return response.json();
    })
    .then(data => {
        records = [...data, ...addedRecords];
        updateCategories();
        updateDisplay();
    })
    .catch(error => {
        container.innerHTML = "<p>Unable to load information.</p>";
        console.error(error);
    });
// DARK MODE
const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    themeToggle.textContent = isDark ? "☀️" : "🌙";
});