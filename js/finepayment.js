const fineContent = document.getElementById("fineContent");

// ================= ADD FINE PAYMENT =================

document.getElementById("addFineBtn").onclick = function () {

    fineContent.innerHTML = `

    <h2>Add Fine Payment</h2>

    <form id="fineForm">

        <label>Amount</label><br>
        <input type="number" step="0.01" id="amount" required><br><br>

        <label>Payment Date</label><br>
        <input type="datetime-local" id="paymentDate" required><br><br>

        <button type="submit">Save Payment</button>

    </form>

    `;

    document.getElementById("fineForm").onsubmit = savePayment;

};

async function savePayment(e){

    e.preventDefault();

    const payment = {

        amount: parseFloat(document.getElementById("amount").value),

        paymentDate: document.getElementById("paymentDate").value

    };

    try{

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/reservationpost",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(payment)

        });

        if(response.ok){

            alert("Fine Payment Added Successfully");

            document.getElementById("fineForm").reset();

        }else{

            const error = await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}
// ================= GET ALL FINE PAYMENTS =================

document.getElementById("getAllFineBtn").onclick = getAllPayments;

async function getAllPayments() {

    try {

        const response = await fetch("https://booknestfullstack-o0qm.onrender.com/reservationget");

        if (!response.ok) {
            throw new Error("Unable to fetch payments");
        }

        const payments = await response.json();

        let html = `
            <h2>Fine Payment List</h2>

            <table border="1" cellpadding="10" cellspacing="0" width="100%">
                <tr>
                    <th>ID</th>
                    <th>Amount</th>
                    <th>Payment Date</th>
                </tr>
        `;

        payments.forEach(payment => {

            html += `
                <tr>
                    <td>${payment.id}</td>
                    <td>${payment.amount}</td>
                    <td>${payment.paymentDate}</td>
                </tr>
            `;

        });

        html += `</table>`;

        fineContent.innerHTML = html;

    } catch (error) {

        console.error(error);

        alert("Unable to Fetch Payments");

    }

}

// ================= GET PAYMENT BY ID =================

document.getElementById("getFineByIdBtn").onclick = function () {

    fineContent.innerHTML = `

        <h2>Get Payment By ID</h2>

        <input type="number" id="paymentId" placeholder="Enter Payment ID">

        <br><br>

        <button onclick="searchPayment()">Search</button>

        <br><br>

        <div id="paymentResult"></div>

    `;

};

async function searchPayment() {

    const id = document.getElementById("paymentId").value;

    if (id === "") {

        alert("Please Enter Payment ID");

        return;

    }

    try {

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/reservationget/${id}`);

        if (!response.ok) {

            throw new Error("Not Found");

        }

        const payment = await response.json();

        document.getElementById("paymentResult").innerHTML = `

            <h3>Payment Details</h3>

            <p><b>ID :</b> ${payment.id}</p>

            <p><b>Amount :</b> ${payment.amount}</p>

            <p><b>Payment Date :</b> ${payment.paymentDate}</p>

        `;

    } catch (error) {

        alert("Payment Not Found");

    }

}
// ================= UPDATE FINE PAYMENT =================

document.getElementById("updateFineBtn").onclick = function () {

    fineContent.innerHTML = `

    <h2>Update Fine Payment</h2>

    <input type="number" id="updatePaymentId" placeholder="Enter Payment ID"><br><br>

    <label>Amount</label><br>

    <input type="number" step="0.01" id="updateAmount"><br><br>

    <label>Payment Date</label><br>

    <input type="datetime-local" id="updatePaymentDate"><br><br>

    <button onclick="updatePayment()">Update Payment</button>

    `;

};

async function updatePayment(){

    const id = document.getElementById("updatePaymentId").value;

    const payment = {

        amount: parseFloat(document.getElementById("updateAmount").value),

        paymentDate: document.getElementById("updatePaymentDate").value

    };

    try{

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/reservationupdate/${id}`,{

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body: JSON.stringify(payment)

        });

        if(response.ok){

            alert("Fine Payment Updated Successfully");

        }else{

            const error = await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}

// ================= DELETE FINE PAYMENT =================

document.getElementById("deleteFineBtn").onclick = function(){

    fineContent.innerHTML = `

    <h2>Delete Fine Payment</h2>

    <input type="number" id="deletePaymentId" placeholder="Enter Payment ID">

    <br><br>

    <button onclick="deletePayment()">Delete Payment</button>

    `;

};

async function deletePayment(){

    const id = document.getElementById("deletePaymentId").value;

    if(id===""){

        alert("Please Enter Payment ID");

        return;

    }

    if(!confirm("Are you sure you want to delete this payment?")){

        return;

    }

    try{

        const response = await fetch(`https://booknestfullstack-o0qm.onrender.com/reservationdelete/${id}`,{

            method:"DELETE"

        });

        if(response.ok){

            alert("Fine Payment Deleted Successfully");

            document.getElementById("deletePaymentId").value = "";

        }else{

            const error = await response.text();

            alert(error);

        }

    }catch(error){

        console.error(error);

        alert("Server Error");

    }

}