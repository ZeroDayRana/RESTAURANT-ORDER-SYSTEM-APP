const connection = require("../util/db-connection");

const createOrder = (req,res)=>{
    try{
        const {dish, price, tableNo} = req.body;
        if(!dish || !price || !tableNo){
            return res.status(400).json({success: false, message:"All fields are required"});
        }
        //DB code
        const sql = `INSERT INTO orders(dish, price, tableNo) VALUES(?,?,?)`;
        connection.query(sql,[dish, price, tableNo],(err,result)=>{
            if(err){
                console.error(err);
                return res.status(500).json({success: false, message:"Something went wrong"});
            }
            return res.status(201).json({success: true, message:"Order created successfully"});
        });
    }
    catch(err){
        console.error(err.message);
        return res.status(500).json({success: false, message: err.message});
    }  
}


const updateOrder = (req, res) => {
    try {
        const { id } = req.params;
        const { dish, price, tableNo } = req.body;

        let fields = [];
        let values = [];

        if (dish !== undefined && dish.trim() !== "") {
        fields.push("dish = ?");
        values.push(dish);
        }

        if (price !== undefined && price !== null) {
            fields.push("price = ?");
            values.push(price);
        }

        if (tableNo !== undefined) {
            if (tableNo < 1 || tableNo > 3) {
                return res.status(400).json({
                    success: false,
                    message: "Table number must be between 1 and 3"
                });
            }
        fields.push("tableNo = ?");
        values.push(tableNo);
        }

        if (fields.length === 0) {
            return res.status(400).json({ success: false, message: "No fields to update" });
        }

        const sql = `UPDATE orders SET ${fields.join(", ")} WHERE id = ?`;
        values.push(id);

        connection.query(sql, values, (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: "Something went wrong" });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ success: false, message: "Order not found" });
            }

            return res.status(200).json({ success: true, message: "Order updated successfully" });
        });

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: err.message });
    }
};

const deleteOrder = (req, res) => {
    try {
        const { id } = req.params;

        const sql = `DELETE FROM orders WHERE id = ?`;

        connection.query(sql, [id], (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ success: false, message: "Something went wrong" });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ success: false, message: "Order not found" });
            }

            // Check if table is empty
            connection.query("SELECT COUNT(*) AS count FROM orders", (err2, rows) => {
                if (err2) {
                    console.error(err2);
                    return;
                }

                if (rows[0].count === 0) {
                    connection.query("ALTER TABLE orders AUTO_INCREMENT = 1", (err3) => {
                        if (err3) {
                            console.error("Failed to reset AUTO_INCREMENT", err3);
                        }
                    });
                }
            });

            return res.status(200).json({ success: true, message: "Order deleted successfully" });
        });

    } catch (err) {
        console.error(err.message);
        return res.status(500).json({ success: false, message: err.message });
    }
};

const displayOrder = (req,res)=>{
    try{
        //DB code
        const sql = `SELECT id, dish, price, tableNo FROM orders`;
        connection.query(sql,(err,result)=>{
            if(err){
                console.error(err);
                return res.status(500).json({success: false, message:"Something went wrong"});
            }
            if (result.length === 0) {
                return res.status(404).json({success: false,message: "No orders found"});
            }
            return res.status(200).json({success: true, count: result.length, data: result});
        });
    }
    catch(err){
        console.error(err.message);
        return res.status(500).json({success: false, message: err.message});
    }
}
module.exports = {createOrder, updateOrder, deleteOrder, displayOrder};