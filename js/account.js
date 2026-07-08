const contentArea = document.getElementById("contentArea");

document.getElementById("addBtn").onclick = function () {

    contentArea.innerHTML = `

    <h2>Add Library Account</h2>

    <form id="addForm">

        <label>Full Name</label><br>
        <input type="text" id="fullName"><br><br>

        <label>Email</label><br>
        <input type="email" id="email"><br><br>

        <label>Password</label><br>
        <input type="password" id="password"><br><br>

        <label>Active</label>
        <input type="checkbox" id="active" checked><br><br>

        <button type="submit">Save</button>

    </form>

    `;

    document.getElementById("addForm").onsubmit = addAccount;

};

async function addAccount(e){

    e.preventDefault();

    const account = {

        fullName: document.getElementById("fullName").value,

        email: document.getElementById("email").value,

        passwordHash: document.getElementById("password").value,

        isActive: document.getElementById("active").checked

    };

    const response = await fetch("https://booknestfullstack-o0qm.onrender.com/booknest/post",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(account)

    });

   if (response.ok) {

    alert("Library Account Added Successfully");

} else {

    const errorText = await response.text();

    console.log(errorText);

    alert(errorText);

}

}
// ===================== GET ALL =====================

document.getElementById("getAllBtn").onclick = getAllAccounts;

async function getAllAccounts() {

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/booknest/get");

        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const data = await response.json();

        let html = `
            <h2>Library Accounts</h2>

            <table border="1" cellpadding="10" cellspacing="0" width="100%">
                <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Active</th>
                </tr>
        `;

        data.forEach(account => {

            html += `
                <tr>
                    <td>${account.id}</td>
                    <td>${account.fullName}</td>
                    <td>${account.email}</td>
                    <td>${account.active ?? account.isActive}</td>
                </tr>
            `;

        });

        html += `</table>`;

        contentArea.innerHTML = html;

    } catch (error) {

        console.error(error);
        alert("Unable to fetch data");

    }

}
// ===================== GET BY ID =====================

document.getElementById("getByIdBtn").onclick = function () {

    contentArea.innerHTML = `

        <h2>Get Library Account By ID</h2>

        <input type="number" id="accountId" placeholder="Enter ID">

        <br><br>

        <button onclick="searchAccount()">Search</button>

        <br><br>

        <div id="result"></div>

    `;

};

async function searchAccount() {

    const id = document.getElementById("accountId").value;

    if (id === "") {
        alert("Please enter ID");
        return;
    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/booknest/get/${id}`);

        if (!response.ok) {
            throw new Error("Account not found");
        }

        const account = await response.json();

        document.getElementById("result").innerHTML = `
            <h3>Account Details</h3>

            <p><b>ID :</b> ${account.id}</p>

            <p><b>Name :</b> ${account.fullName}</p>

            <p><b>Email :</b> ${account.email}</p>

            <p><b>Active :</b> ${account.active ?? account.isActive}</p>
        `;

    } catch (error) {

        alert("Account Not Found");

    }

}
// ===================== UPDATE =====================

document.getElementById("updateBtn").onclick = function () {

    contentArea.innerHTML = `

        <h2>Update Library Account</h2>

        <input type="number" id="updateId" placeholder="Enter ID"><br><br>

        <input type="text" id="updateName" placeholder="Full Name"><br><br>

        <input type="email" id="updateEmail" placeholder="Email"><br><br>

        <input type="password" id="updatePassword" placeholder="Password"><br><br>

        <label>Active</label>
        <input type="checkbox" id="updateActive" checked><br><br>

        <button onclick="updateAccount()">Update</button>

    `;

};

async function updateAccount() {

    const id = document.getElementById("updateId").value;

    const account = {

        fullName: document.getElementById("updateName").value,

        email: document.getElementById("updateEmail").value,

        passwordHash: document.getElementById("updatePassword").value,

        isActive: document.getElementById("updateActive").checked

    };

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/booknest/update/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(account)

        });

        if (response.ok) {

            alert("Library Account Updated Successfully");

        } else {

            alert("Update Failed");

        }

    } catch (error) {

        console.error(error);

        alert("Server Error");

    }

}
// ===================== DELETE =====================

document.getElementById("deleteBtn").onclick = function () {

    contentArea.innerHTML = `

        <h2>Delete Library Account</h2>

        <input type="number" id="deleteId" placeholder="Enter ID">

        <br><br>

        <button onclick="deleteAccount()">Delete</button>

    `;

};

async function deleteAccount() {

    const id = document.getElementById("deleteId").value;

    if (id === "") {

        alert("Please enter ID");

        return;

    }

    const confirmDelete = confirm("Are you sure you want to delete this account?");

    if (!confirmDelete) {

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/booknest/delete/${id}`, {

            method: "DELETE"

        });

        if (response.ok) {

            alert("Library Account Deleted Successfully");

            document.getElementById("deleteId").value = "";

        } else {

            alert("Delete Failed");

        }

    } catch (error) {

        console.error(error);

        alert("Server Error");

    }

}