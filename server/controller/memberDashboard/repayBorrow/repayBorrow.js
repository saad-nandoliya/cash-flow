const connection = require("../../../connection/connection");

const getRepayBorrowPaymentData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_deposit_borrowed_payment";
        connection.query(q, (err, data) => {
            if (err) {
                return res.status(500);
            }
            return res.json(data);
        });
    } catch (error) {
        console.log(error);
    }
};

const getRepayBorrowPaymentById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_deposit_borrowed_payment WHERE id = ?";
        connection.query(q, [req.params.id], (err, data) => {
            if (err) {
                return res.status(500).json(err);
            }
            return res.json(data);
        });
    } catch (error) {
        console.log(err);
    }
};

const getRepayBorrowPaymentByMemberId = async (req, res) => {
    try {
        const q = `
            SELECT cf_deposit_borrowed_payment.*,
            DATE_FORMAT(date, '%d-%m-%Y') AS date 
            FROM cf_deposit_borrowed_payment 
            WHERE m_id = ?`;

        connection.query(q, [req.params.id], (err, data) => {
            if (err) {
                return res.status(500).json(err);
            }
            return res.json(data);
        });
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const addRepayBorrowPayment = async (req, res) => {
    try {
        const {
            amount,
            deposite_by,
            mobile_no,
            m_id,
            collected_by,
            collected_user,
            date,
            note,
        } = req.body;

        const sql =
            "INSERT INTO cf_deposit_borrowed_payment ( amount,deposite_by,mobile_no,m_id,collected_by,collected_user,date,note) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
        const values = [
            amount,
            deposite_by,
            mobile_no,
            m_id,
            collected_by,
            collected_user,
            date,
            note,
        ];

        console.log(values);
        await connection.query(sql, values);
        res.sendStatus(200);
    } catch (error) {
        console.error("Error Adding Data", error);
        res.status(500).send("Internal Server Error");
    }
};

const updateRepayBorrowPayment = async (req, res) => {
    const { id } = req.params;
    const {
        amount,
        deposite_by,
        mobile_no,
        m_id,
        collected_by,
        collected_user,
        date,
        note,
    } = req.body;

    try {
        const sql = `
              UPDATE cf_deposit_borrowed_payment SET                  
                   amount= ?,deposite_by = ?,mobile_no = ?,m_id = ?,collected_by = ?,collected_user = ?,date = ?,note= ?WHERE id = ?
          `;

        const values = [
            amount,
            deposite_by,
            mobile_no,
            m_id,
            collected_by,
            collected_user,
            date,
            note,
            id,
        ];
        console.log(values);

        await connection.query(sql, values);

        res.status(200).json({ message: " updated successfully" });
    } catch (error) {
        console.error("Error updating :", error);
        res.status(500).json({ error: "Failed to update " });
    }
};

const deleteRepayBorrowPayment = async (req, res) => {
    const id = req.params.id;
    try {
        const query = "DELETE FROM cf_deposit_borrowed_payment WHERE id = ?";
        connection.query(query, [id], (err, results) => {
            if (err) {
                res
                    .status(500)
                    .json({ error: "Error deleting item from the database" });
            } else {
                res.json({ message: " deleted successfully" });
            }
        });
    } catch (error) {
        console.log(err);
    }
};

module.exports = {
    getRepayBorrowPaymentData,
    getRepayBorrowPaymentById,
    getRepayBorrowPaymentByMemberId,
    addRepayBorrowPayment,
    deleteRepayBorrowPayment,
    updateRepayBorrowPayment,
};