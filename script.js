```javascript
/* ==========================================
   BOOK HAVEN - MAIN JAVASCRIPT
   Library Management System
========================================== */


/* 1. BOOK SEARCH */

function searchBooks() {
    const searchInput = document.getElementById("bookSearch");

    if (!searchInput) return;

    const searchValue = searchInput.value.toLowerCase().trim();
    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach(card => {
        const bookName = card.innerText.toLowerCase();

        card.style.display = bookName.includes(searchValue)
            ? ""
            : "none";
    });
}


/* 2. BOOK CATEGORY FILTER */

function filterBooks(category) {
    const bookCards = document.querySelectorAll(".book-card");

    bookCards.forEach(card => {
        const bookCategory = card.dataset.category;

        if (category === "all" || bookCategory === category) {
            card.style.display = "";
        } else {
            card.style.display = "none";
        }
    });
}


/* 3. BORROW RECORDS */

function getBorrowRecords() {
    return JSON.parse(
        localStorage.getItem("bookHavenBorrowRecords")
    ) || [];
}

function saveBorrowRecords(records) {
    localStorage.setItem(
        "bookHavenBorrowRecords",
        JSON.stringify(records)
    );
}

function getActiveBorrowCount() {
    const records = getBorrowRecords();

    return records.filter(record =>
        record.status !== "Returned"
    ).length;
}


/* 4. DONATION RECORDS */

function getDonationRecords() {
    return JSON.parse(
        localStorage.getItem("bookHavenDonations")
    ) || [];
}

function saveDonationRecords(records) {
    localStorage.setItem(
        "bookHavenDonations",
        JSON.stringify(records)
    );
}


/* 5. DASHBOARD STATISTICS */

function updateDashboardStats() {
    const borrowCount = document.getElementById("borrowedCount");
    const donationCount = document.getElementById("donationCount");

    if (borrowCount) {
        borrowCount.textContent = getActiveBorrowCount();
    }

    if (donationCount) {
        donationCount.textContent = getDonationRecords().length;
    }
}


/* 6. MOBILE MENU */

function toggleMenu() {
    const menu = document.querySelector(".nav-links");

    if (menu) {
        menu.classList.toggle("show");
    }
}


/* 7. CURRENT YEAR */

function updateFooterYear() {
    const yearElements = document.querySelectorAll(".current-year");

    yearElements.forEach(element => {
        element.textContent = new Date().getFullYear();
    });
}


/* 8. INITIALIZE WEBSITE */

document.addEventListener("DOMContentLoaded", function() {

    updateDashboardStats();
    updateFooterYear();

    console.log("Book Haven JavaScript loaded successfully!");

});
```