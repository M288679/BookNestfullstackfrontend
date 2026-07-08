const issueContent = document.getElementById("issueContent");

// ================= ADD ISSUE =================

document.getElementById("addIssueBtn").onclick = function () {

    issueContent.innerHTML = `

    <h2>Add Book Issue</h2>

    <form id="issueForm">

        <label>Issue Date</label><br>
        <input type="datetime-local" id="issueDate" required><br><br>

        <label>Due Date</label><br>
        <input type="datetime-local" id="dueDate" required><br><br>

        <label>Return Date</label><br>
        <input type="datetime-local" id="returnDate"><br><br>

        <label>Fine Amount</label><br>
        <input type="number" step="0.01" id="fineAmount" value="0"><br><br>

        <button type="submit">Save Issue</button>

    </form>

    `;

    document.getElementById("issueForm").onsubmit = saveIssue;

};

async function saveIssue(e) {

    e.preventDefault();

    const issue = {

        issueDate: document.getElementById("issueDate").value,

        dueDate: document.getElementById("dueDate").value,

        returnDate: document.getElementById("returnDate").value || null,

        fineAmount: parseFloat(document.getElementById("fineAmount").value)

    };

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/bookissue/issuepostbook", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(issue)

        });

        if (response.ok) {

            alert("Book Issue Saved Successfully");

            document.getElementById("issueForm").reset();

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}
// ================= GET ALL ISSUES =================

document.getElementById("getAllIssueBtn").onclick = getAllIssues;

async function getAllIssues() {

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/bookissue/issuegetbook");

        if (!response.ok) {
            throw new Error("Unable to fetch issue records");
        }

        const issues = await response.json();

        let html = `
            <h2>Book Issue Records</h2>

            <table border="1" cellpadding="10" cellspacing="0" width="100%">
                <tr>
                    <th>ID</th>
                    <th>Issue Date</th>
                    <th>Due Date</th>
                    <th>Return Date</th>
                    <th>Fine Amount</th>
                </tr>
        `;

        issues.forEach(issue => {

            html += `
                <tr>
                    <td>${issue.id}</td>
                    <td>${issue.issueDate}</td>
                    <td>${issue.dueDate}</td>
                    <td>${issue.returnDate ?? "-"}</td>
                    <td>${issue.fineAmount}</td>
                </tr>
            `;

        });

        html += `</table>`;

        issueContent.innerHTML = html;

    } catch (error) {

        console.error(error);

        alert("Unable to fetch issue records");

    }

}
// ================= GET ISSUE BY ID =================

document.getElementById("getIssueByIdBtn").onclick = function () {

    issueContent.innerHTML = `

        <h2>Get Book Issue By ID</h2>

        <input type="number" id="issueId" placeholder="Enter Issue ID">

        <br><br>

        <button onclick="searchIssue()">Search</button>

        <br><br>

        <div id="issueResult"></div>

    `;

};

async function searchIssue() {

    const id = document.getElementById("issueId").value;

    if (id === "") {

        alert("Please Enter Issue ID");

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/bookissue/issuegetid/${id}`);

        if (!response.ok) {

            throw new Error("Issue Record Not Found");

        }

        const issue = await response.json();

        document.getElementById("issueResult").innerHTML = `

            <h3>Issue Details</h3>

            <p><b>ID :</b> ${issue.id}</p>

            <p><b>Issue Date :</b> ${issue.issueDate}</p>

            <p><b>Due Date :</b> ${issue.dueDate}</p>

            <p><b>Return Date :</b> ${issue.returnDate ?? "-"}</p>

            <p><b>Fine Amount :</b> ${issue.fineAmount}</p>

        `;

    } catch (error) {

        console.error(error);

        alert("Issue Record Not Found");

    }

}
// ================= UPDATE ISSUE =================

document.getElementById("updateIssueBtn").onclick = function () {

    issueContent.innerHTML = `

    <h2>Update Book Issue</h2>

    <input type="number" id="updateIssueId" placeholder="Issue ID"><br><br>

    <label>Issue Date</label><br>
    <input type="datetime-local" id="updateIssueDate"><br><br>

    <label>Due Date</label><br>
    <input type="datetime-local" id="updateDueDate"><br><br>

    <label>Return Date</label><br>
    <input type="datetime-local" id="updateReturnDate"><br><br>

    <label>Fine Amount</label><br>
    <input type="number" step="0.01" id="updateFineAmount"><br><br>

    <button onclick="updateIssue()">Update Issue</button>

    `;

};

async function updateIssue() {

    const id = document.getElementById("updateIssueId").value;

    const issue = {

        issueDate: document.getElementById("updateIssueDate").value,

        dueDate: document.getElementById("updateDueDate").value,

        returnDate: document.getElementById("updateReturnDate").value || null,

        fineAmount: parseFloat(document.getElementById("updateFineAmount").value)

    };

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/bookissue/issueupdateid/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(issue)

        });

        if (response.ok) {

            alert("Issue Updated Successfully");

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}
// ================= DELETE ISSUE =================

document.getElementById("deleteIssueBtn").onclick = function () {

    issueContent.innerHTML = `

        <h2>Delete Book Issue</h2>

        <input type="number" id="deleteIssueId" placeholder="Enter Issue ID">

        <br><br>

        <button onclick="deleteIssue()">Delete Issue</button>

    `;

};

async function deleteIssue() {

    const id = document.getElementById("deleteIssueId").value;

    if (id === "") {

        alert("Please Enter Issue ID");

        return;

    }

    const confirmDelete = confirm("Are you sure you want to delete this issue record?");

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/bookissue/issuedeleteid/${id}`, {

            method: "DELETE"

        });

        if (response.ok) {

            alert("Issue Record Deleted Successfully");

            document.getElementById("deleteIssueId").value = "";

        } else {

            const error = await response.text();

            alert(error);

        }

    } catch (err) {

        console.error(err);

        alert("Server Error");

    }

}