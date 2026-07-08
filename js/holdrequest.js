const holdContent = document.getElementById("holdContent");

// ================= ADD HOLD REQUEST =================

document.getElementById("addHoldBtn").onclick = function () {

    holdContent.innerHTML = `

    <h2>Add Hold Request</h2>

    <form id="holdForm">

        <label>Request Date</label><br>
        <input type="datetime-local" id="requestDate" required><br><br>

        <button type="submit">Save Hold Request</button>

    </form>

    `;

    document.getElementById("holdForm").onsubmit = saveHold;

};

async function saveHold(e){

    e.preventDefault();

    const hold = {

        requestDate: document.getElementById("requestDate").value

    };

    try{

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/holdpost",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(hold)

        });

        if(response.ok){

            alert("Hold Request Added Successfully");

            document.getElementById("holdForm").reset();

        }else{

            const error = await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}
// ================= GET ALL HOLD REQUEST =================

document.getElementById("getAllHoldBtn").onclick = getAllHold;

async function getAllHold() {

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/holdget");

        if (!response.ok) {
            throw new Error("Unable to fetch Hold Requests");
        }

        const holds = await response.json();

        let html = `
            <h2>Hold Request List</h2>

            <table border="1" cellpadding="10" cellspacing="0" width="100%">

                <tr>
                    <th>ID</th>
                    <th>Request Date</th>
                </tr>
        `;

        holds.forEach(hold => {

            html += `

                <tr>
                    <td>${hold.id}</td>
                    <td>${hold.requestDate}</td>
                </tr>

            `;

        });

        html += `</table>`;

        holdContent.innerHTML = html;

    } catch (error) {

        console.error(error);

        alert("Unable to Fetch Hold Requests");

    }

}

// ================= GET HOLD REQUEST BY ID =================

document.getElementById("getHoldByIdBtn").onclick = function () {

    holdContent.innerHTML = `

        <h2>Get Hold Request By ID</h2>

        <input type="number" id="holdId" placeholder="Enter Hold ID">

        <br><br>

        <button onclick="searchHold()">Search</button>

        <br><br>

        <div id="holdResult"></div>

    `;

};

async function searchHold() {

    const id = document.getElementById("holdId").value;

    if (id === "") {

        alert("Please Enter Hold ID");

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/holdget/${id}`);

        if (!response.ok) {

            throw new Error("Not Found");

        }

        const hold = await response.json();

        document.getElementById("holdResult").innerHTML = `

            <h3>Hold Request Details</h3>

            <p><b>ID :</b> ${hold.id}</p>

            <p><b>Request Date :</b> ${hold.requestDate}</p>

        `;

    } catch (error) {

        alert("Hold Request Not Found");

    }

}
// ================= UPDATE HOLD REQUEST =================

document.getElementById("updateHoldBtn").onclick = function () {

    holdContent.innerHTML = `

    <h2>Update Hold Request</h2>

    <input type="number" id="updateHoldId" placeholder="Enter Hold ID"><br><br>

    <label>Request Date</label><br>

    <input type="datetime-local" id="updateRequestDate"><br><br>

    <button onclick="updateHold()">Update Hold Request</button>

    `;

};

async function updateHold(){

    const id=document.getElementById("updateHoldId").value;

    const hold={

        requestDate:document.getElementById("updateRequestDate").value

    };

    try{

        const response=await fetch(`https://booknestfullstack-o0qm.onrender.com/holdupdate/${id}`,{

            method:"PUT",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(hold)

        });

        if(response.ok){

            alert("Hold Request Updated Successfully");

        }else{

            const error=await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}

// ================= DELETE HOLD REQUEST =================

document.getElementById("deleteHoldBtn").onclick=function(){

    holdContent.innerHTML=`

    <h2>Delete Hold Request</h2>

    <input type="number" id="deleteHoldId" placeholder="Enter Hold ID">

    <br><br>

    <button onclick="deleteHold()">Delete Hold Request</button>

    `;

};

async function deleteHold(){

    const id=document.getElementById("deleteHoldId").value;

    if(id===""){

        alert("Please Enter Hold ID");

        return;

    }

    if(!confirm("Are you sure?")){

        return;

    }

    try{

        const response=await fetch(`https://booknestfullstack-o0qm.onrender.com/holddelete/${id}`,{

            method:"DELETE"

        });

        if(response.ok){

            alert("Hold Request Deleted Successfully");

        }else{

            const error=await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}