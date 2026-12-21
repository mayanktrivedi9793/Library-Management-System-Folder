
// Get saved books from Local Storage
let books = JSON.parse(localStorage.getItem("libraryBooks")) || [];

// Save books
function saveBooks() {
    localStorage.setItem("libraryBooks", JSON.stringify(books));
}

// Add Book
document.getElementById("bookForm").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("authorName").value.trim();
    let id = document.getElementById("bookId").value.trim();

    // Check duplicate Book ID
    if (books.some(book => book.id.toLowerCase() === id.toLowerCase())) {
        alert("This Book ID already exists!");
        return;
    }

    let book = {
        id: id,
        name: name,
        author: author,
        status: "Available"
    };

    books.push(book);

    saveBooks();
    displayBooks();

    this.reset();

    alert("Book Added Successfully!");
});

// Display Books
function displayBooks() {

    let table = document.getElementById("bookTable");
    let search = document.getElementById("search").value.toLowerCase();

    table.innerHTML = "";

    let filteredBooks = books.filter(book =>
        book.name.toLowerCase().includes(search) ||
        book.author.toLowerCase().includes(search) ||
        book.id.toLowerCase().includes(search)
    );

    filteredBooks.forEach(book => {

        let row = document.createElement("tr");

        let idCell = document.createElement("td");
        idCell.textContent = book.id;

        let nameCell = document.createElement("td");
        nameCell.textContent = book.name;

        let authorCell = document.createElement("td");
        authorCell.textContent = book.author;

        let statusCell = document.createElement("td");
        statusCell.textContent = book.status;

        let actionCell = document.createElement("td");

        // Issue or Return Button
        let actionButton = document.createElement("button");

        if (book.status === "Available") {
            actionButton.textContent = "Issue";
            actionButton.className = "issue-btn";

            actionButton.onclick = function() {
                issueBook(book.id);
            };

        } else {
            actionButton.textContent = "Return";
            actionButton.className = "return-btn";

            actionButton.onclick = function() {
                returnBook(book.id);
            };
        }

        // Delete Button
        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.onclick = function() {
            deleteBook(book.id);
        };

        actionCell.appendChild(actionButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(idCell);
        row.appendChild(nameCell);
        row.appendChild(authorCell);
        row.appendChild(statusCell);
        row.appendChild(actionCell);

        table.appendChild(row);
    });

    updateDashboard();
}

// Issue Book
function issueBook(id) {

    let book = books.find(book => book.id === id);

    if (book) {
        book.status = "Issued";

        saveBooks();
        displayBooks();

        alert("Book Issued Successfully!");
    }
}

// Return Book
function returnBook(id) {

    let book = books.find(book => book.id === id);

    if (book) {
        book.status = "Available";

        saveBooks();
        displayBooks();

        alert("Book Returned Successfully!");
    }
}

// Delete Book
function deleteBook(id) {

    if (confirm("Are you sure you want to delete this book?")) {

        books = books.filter(book => book.id !== id);

        saveBooks();
        displayBooks();

        alert("Book Deleted Successfully!");
    }
}

// Update Dashboard
function updateDashboard() {

    let total = books.length;

    let available = books.filter(
        book => book.status === "Available"
    ).length;

    let issued = books.filter(
        book => book.status === "Issued"
    ).length;

    document.getElementById("totalBooks").textContent = total;

    document.getElementById("availableBooks").textContent = available;

    document.getElementById("issuedBooks").textContent = issued;
}

// Search Books
document.getElementById("search").addEventListener("input", displayBooks);

// Load books when website opens
displayBooks();
