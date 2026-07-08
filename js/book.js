const bookContent = document.getElementById("bookContent");

// ================= ADD BOOK =================

document.getElementById("addBookBtn").onclick = function () {

    bookContent.innerHTML = `

    <h2>Add Library Book</h2>

    <form id="bookForm">

        <label>ISBN</label><br>
        <input type="text" id="isbn" required><br><br>

        <label>Title</label><br>
        <input type="text" id="title" required><br><br>

        <label>Author</label><br>
        <input type="text" id="author" required><br><br>

        <label>Category</label><br>
        <input type="text" id="category" required><br><br>

        <label>Total Copies</label><br>
        <input type="number" id="totalCopies" required><br><br>

        <label>Available Copies</label><br>
        <input type="number" id="availableCopies" required><br><br>

        <label>Shelf Location</label><br>
        <input type="text" id="shelfLocation" required><br><br>

        <button type="submit">Save Book</button>

    </form>

    `;

    document.getElementById("bookForm").onsubmit = saveBook;

};

async function saveBook(e) {

    e.preventDefault();

    const book = {

        isbn: document.getElementById("isbn").value,
        title: document.getElementById("title").value,
        author: document.getElementById("author").value,
        category: document.getElementById("category").value,
        totalCopies: parseInt(document.getElementById("totalCopies").value),
        availableCopies: parseInt(document.getElementById("availableCopies").value),
        shelfLocation: document.getElementById("shelfLocation").value

    };

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/libbook/postbook", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(book)

        });

        if (response.ok) {

            alert("Book Added Successfully");

            document.getElementById("bookForm").reset();

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}
// ================= GET ALL BOOKS =================

document.getElementById("getAllBookBtn").onclick = getAllBooks;

async function getAllBooks() {

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/libbook/getbook");

        if (!response.ok) {
            throw new Error("Unable to fetch books");
        }

        const books = await response.json();

        let html = `
            <h2>Library Books</h2>

            <table border="1" cellpadding="10" cellspacing="0" width="100%">
                <tr>
                    <th>ID</th>
                    <th>ISBN</th>
                    <th>Title</th>
                    <th>Author</th>
                    <th>Category</th>
                    <th>Total</th>
                    <th>Available</th>
                    <th>Shelf</th>
                </tr>
        `;

        books.forEach(book => {

            html += `
                <tr>
                    <td>${book.id}</td>
                    <td>${book.isbn}</td>
                    <td>${book.title}</td>
                    <td>${book.author}</td>
                    <td>${book.category}</td>
                    <td>${book.totalCopies}</td>
                    <td>${book.availableCopies}</td>
                    <td>${book.shelfLocation}</td>
                </tr>
            `;

        });

        html += `</table>`;

        bookContent.innerHTML = html;

    } catch (error) {

        console.error(error);

        alert("Unable to fetch books");

    }

}
// ================= GET BOOK BY ID =================

document.getElementById("getBookByIdBtn").onclick = function () {

    bookContent.innerHTML = `

        <h2>Get Book By ID</h2>

        <input type="number" id="bookId" placeholder="Enter Book ID">

        <br><br>

        <button onclick="searchBook()">Search</button>

        <br><br>

        <div id="bookResult"></div>

    `;

};

async function searchBook() {

    const id = document.getElementById("bookId").value;

    if (id === "") {

        alert("Please Enter Book ID");

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/libbook/getbookid/${id}`);

        if (!response.ok) {

            throw new Error("Book Not Found");

        }

        const book = await response.json();

        document.getElementById("bookResult").innerHTML = `

            <h3>Book Details</h3>

            <p><b>ID :</b> ${book.id}</p>

            <p><b>ISBN :</b> ${book.isbn}</p>

            <p><b>Title :</b> ${book.title}</p>

            <p><b>Author :</b> ${book.author}</p>

            <p><b>Category :</b> ${book.category}</p>

            <p><b>Total Copies :</b> ${book.totalCopies}</p>

            <p><b>Available Copies :</b> ${book.availableCopies}</p>

            <p><b>Shelf :</b> ${book.shelfLocation}</p>

        `;

    } catch (error) {

        alert("Book Not Found");

    }

}
// ================= UPDATE BOOK =================

document.getElementById("updateBookBtn").onclick = function () {

    bookContent.innerHTML = `

    <h2>Update Library Book</h2>

    <input type="number" id="updateBookId" placeholder="Book ID"><br><br>

    <input type="text" id="updateIsbn" placeholder="ISBN"><br><br>

    <input type="text" id="updateTitle" placeholder="Title"><br><br>

    <input type="text" id="updateAuthor" placeholder="Author"><br><br>

    <input type="text" id="updateCategory" placeholder="Category"><br><br>

    <input type="number" id="updateTotalCopies" placeholder="Total Copies"><br><br>

    <input type="number" id="updateAvailableCopies" placeholder="Available Copies"><br><br>

    <input type="text" id="updateShelfLocation" placeholder="Shelf Location"><br><br>

    <button onclick="updateBook()">Update Book</button>

    `;

};

async function updateBook() {

    const id = document.getElementById("updateBookId").value;

    const book = {

        isbn: document.getElementById("updateIsbn").value,
        title: document.getElementById("updateTitle").value,
        author: document.getElementById("updateAuthor").value,
        category: document.getElementById("updateCategory").value,
        totalCopies: parseInt(document.getElementById("updateTotalCopies").value),
        availableCopies: parseInt(document.getElementById("updateAvailableCopies").value),
        shelfLocation: document.getElementById("updateShelfLocation").value

    };

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/libbook/update/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(book)

        });

        if (response.ok) {

            alert("Book Updated Successfully");

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}
// ================= DELETE BOOK =================

document.getElementById("deleteBookBtn").onclick = function () {

    bookContent.innerHTML = `

        <h2>Delete Library Book</h2>

        <input type="number" id="deleteBookId" placeholder="Enter Book ID">

        <br><br>

        <button onclick="deleteBook()">Delete Book</button>

    `;

};

async function deleteBook() {

    const id = document.getElementById("deleteBookId").value;

    if (id === "") {

        alert("Please Enter Book ID");

        return;

    }

    const confirmDelete = confirm("Are you sure you want to delete this book?");

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/libbook/delete/${id}`, {

            method: "DELETE"

        });

        if (response.ok) {

            alert("Book Deleted Successfully");

            document.getElementById("deleteBookId").value = "";

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}