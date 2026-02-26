document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM fully loaded and parsed");
    const BASE_URL = "http://localhost:3000";


    async function loadOrders() {
        try {
        const response = await axios.get(`${BASE_URL}`);
        const orders = response.data;
        renderOrders(orders.data);
        } catch (err) {
            console.error("Error loading orders:", err);
        }
    }
    // Call loadOrders when page loads
    loadOrders();
    
    function renderOrders(orders){
        document.getElementById("table1Order").innerHTML = "";
        document.getElementById("table2Order").innerHTML = "";
        document.getElementById("table3Order").innerHTML = "";
        
        orders.forEach(order => {
            const row = `
                <tr>
                    <td>${order.dish}</td>
                    <td>${order.price}</td>
                    <td>
                        <button class="updateBtn btn btn-warning btn-sm me-2" data-id="${order.id}">
                            Edit
                        </button>
                        <button class="deleteBtn btn btn-danger btn-sm" data-id="${order.id}">
                            Delete
                        </button>
                    </td>
                </tr>`;
             document.getElementById(`table${order.tableNo}Order`).innerHTML += row;
        });
    }
  

    //Form submit
    const form = document.getElementById("userForm");
    form.addEventListener("submit", async(e) => {
        e.preventDefault();
        const price = Number(document.getElementById("price").value);
        const dish = document.getElementById("dish").value;
        const tableNo = Number(document.getElementById("tableNos").value);
        const formData = { price, dish, tableNo };

        try{
            const response = await axios.post(`${BASE_URL}`, formData);
            console.log(response.data);
            alert("Order added successfully");
            loadOrders();
        }
        catch(err){
            console.error(err);
        }
    });

    // Event Delegation for Update/Delete
    document.addEventListener("click", async(e) => {
   
        //update order
        try{
            if (e.target.classList.contains("updateBtn")) {
                const id = e.target.dataset.id;

                const newDish = prompt("Enter new dish:");
                const newPrice = prompt("Enter new price:");
                const newTableNo = prompt("Enter table number (1,2,3):");

                let updateData = {};

                if (newDish !== null && newDish.trim() !== "") {
                    updateData.dish = newDish;
                }

                if (newPrice !== null && newPrice.trim() !== "") {
                    updateData.price = Number(newPrice);
                }

                if (newTableNo !== null && newTableNo.trim() !== "") {
                    updateData.tableNo = Number(newTableNo);
                }

                if (Object.keys(updateData).length === 0) {
                    alert("No changes made");
                    return;
                }

                await axios.patch(`${BASE_URL}/${id}`, updateData);

                alert("Order updated successfully");
                loadOrders();
            }
        }
        catch(err){
            console.error(err);
        }

        //delete order
        try{
            if(e.target.classList.contains("deleteBtn")){
                const id = e.target.dataset.id;
                const response = await axios.delete(`${BASE_URL}/${id}`);
                console.log(response.data);
                alert("Order deleted successfully");
                loadOrders();
            }   
        }
        catch(err){
            console.error(err);
        }
    }); 
});