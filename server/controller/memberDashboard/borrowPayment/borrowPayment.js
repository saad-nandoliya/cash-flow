const connection = require("../../../connection/connection");

const getTransactionData = (req, res) => {
    const { id } = req.params;

    try {

        //     const q = `
        //     SELECT 
        //         main_query.*, 
        //         category.name AS cat_name 
        //     FROM (
        //         SELECT 
        //             'Fund Payment' AS transaction_type, 
        //             1 AS type,
        //             id, 
        //             amount, 
        //             collected_by, 
        //             collected_user, 
        //             DATE_FORMAT(date, '%Y-%m-%d') AS date,
        //             note, 
        //             m_id, 
        //             c_id 
        //         FROM cf_main_payment 
        //         WHERE m_id = ?
        //         UNION ALL
        //         SELECT 
        //             'Refund Payment' AS transaction_type, 
        //             0 AS type,
        //             id, 
        //             amount, 
        //             return_by AS collected_by,
        //             returned_user AS collected_user,
        //             DATE_FORMAT(date, '%Y-%m-%d') AS date,
        //             note, 
        //             m_id, 
        //             c_id 
        //         FROM cf_main_payment_return 
        //         WHERE m_id = ?
        //         UNION ALL
        //         SELECT 
        //             'Borrow Payment' AS transaction_type, 
        //             0 AS type,
        //             id, 
        //             amount, 
        //             given_by AS collected_by,
        //             given_user AS collected_user,
        //             DATE_FORMAT(date, '%Y-%m-%d') AS date,
        //             note, 
        //             m_id, 
        //             NULL AS c_id
        //         FROM cf_borrow_payment 
        //         WHERE m_id = ?
        //         UNION ALL
        //         SELECT 
        //             'RePay Payment' AS transaction_type, 
        //             1 AS type,
        //             id, 
        //             amount, 
        //             deposite_by AS collected_by,
        //             collected_user, 
        //             DATE_FORMAT(date, '%Y-%m-%d') AS date,
        //             note, 
        //             m_id, 
        //             NULL AS c_id
        //         FROM cf_deposit_borrowed_payment 
        //         WHERE m_id = ?
        //     ) AS main_query 
        //     LEFT JOIN cf_category AS category ON main_query.c_id = category.id 
        //     ORDER BY main_query.date DESC;
        // `;


        const q =
            "SELECT main_query.*, category.name AS cat_name FROM ( SELECT 'Fund Payment' AS table_name, '1' AS type, id, amount, collected_by, collected_user, DATE_FORMAT(date, '%Y-%m-%d') as date, note, m_id, c_id FROM cf_main_payment WHERE m_id = ? UNION ALL SELECT 'Refund Payment' AS table_name, '0' AS type, id, amount, return_by, returned_user, DATE_FORMAT(date, '%Y-%m-%d') as date, note, m_id, c_id FROM cf_main_payment_return WHERE m_id = ? UNION ALL SELECT 'Borrow Payment' AS table_name, '0' AS type, id, amount, given_by AS collected_by, given_user AS collected_user, DATE_FORMAT(date, '%Y-%m-%d') as date, note, m_id, NULL AS c_id FROM cf_borrow_payment WHERE m_id = ? UNION ALL SELECT 'RePay Payment' AS table_name, '1' AS type, id, amount, deposite_by AS  collected_by, collected_user, DATE_FORMAT(date, '%Y-%m-%d') as date, note, m_id, NULL AS c_id FROM cf_deposit_borrowed_payment WHERE m_id = ? ) AS main_query LEFT JOIN cf_category AS category ON main_query.c_id = category.id ORDER BY main_query.date;";


        const data = [id, id, id, id];
        connection.query(q, data, (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: 1, msg: "Error fetching transactions" });
            }
            return res.status(200).json(rows);
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 1, msg: "Internal Server Error" });
    }
};

const getBorrowPaymentData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_borrow_payment";
        connection.query(q, (err, data) => {
            if (err) {
                return res.status(500).json({ error: "Failed to retrieve data" });
            }
            return res.json(data);
        });
    } catch (error) {
        console.error("Error retrieving data:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getBorrowPaymentById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_borrow_payment WHERE id = ?";
        connection.query(q, [req.params.id], (err, data) => {
            if (err) {
                return res.status(500).json({ error: "Failed to retrieve data" });
            }
            return res.json(data);
        });
    } catch (error) {
        console.error("Error retrieving data by ID:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const getBorrowPaymentByMemberId = async (req, res) => {
    try {
        const q = `SELECT cf_borrow_payment.*, 
                          DATE_FORMAT(cf_borrow_payment.date, '%d-%m-%Y') AS date,
                          cf_member_master.fname,
                          cf_member_master.mname,
                          cf_member_master.lname
                   FROM cf_borrow_payment
                   JOIN cf_member_master ON cf_borrow_payment.bail_m_id = cf_member_master.id
                   WHERE cf_borrow_payment.m_id = ?`;

        connection.query(q, [req.params.id], (err, data) => {
            if (err) {
                return res.status(500).json({ error: "Failed to retrieve data" });
            }
            return res.json(data);
        });
    } catch (error) {
        console.error("Error retrieving data by member ID:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const addBorrowPaymentData = async (req, res) => {
    try {
        const {
            amount,
            date,
            note,
            m_id,
            bail_m_id,
            bail_m_id2,
            given_by,
            given_user,
        } = req.body;

        const sql = `INSERT INTO cf_borrow_payment 
                     (amount, date, note, m_id, bail_m_id, bail_m_id2, given_by, given_user) 
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [amount, date, note, m_id, bail_m_id, bail_m_id2, given_by, given_user];

        connection.query(sql, values, (err, result) => {
            if (err) {
                console.error("Error adding data:", err);
                return res.status(500).json({ error: "Failed to add data" });
            }
            res.status(201).json({ message: "Data added successfully", id: result.insertId });
        });
    } catch (error) {
        console.error("Error adding data:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const updateBorrowPaymentData = async (req, res) => {
    const { id } = req.params;
    const {
        amount,
        date,
        note,
        m_id,
        bail_m_id,
        bail_m_id2,
        given_by,
        given_user,
    } = req.body;

    try {
        const sql = `UPDATE cf_borrow_payment 
                     SET amount = ?, date = ?, note = ?, m_id = ?, bail_m_id = ?, bail_m_id2 = ?, given_by = ?, given_user = ?
                     WHERE id = ?`;

        const values = [amount, date, note, m_id, bail_m_id, bail_m_id2, given_by, given_user, id];

        connection.query(sql, values, (err, result) => {
            if (err) {
                console.error("Error updating data:", err);
                return res.status(500).json({ error: "Failed to update data" });
            }
            res.status(200).json({ message: "Data updated successfully" });
        });
    } catch (error) {
        console.error("Error updating data:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

const deleteBorrowPaymentData = async (req, res) => {
    const { id } = req.params;

    try {
        const query = "DELETE FROM cf_borrow_payment WHERE id = ?";
        connection.query(query, [id], (err, result) => {
            if (err) {
                console.error("Error deleting data:", err);
                return res.status(500).json({ error: "Failed to delete data" });
            }
            res.status(200).json({ message: "Data deleted successfully" });
        });
    } catch (error) {
        console.error("Error deleting data:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

module.exports = {
    getTransactionData,
    getBorrowPaymentData,
    getBorrowPaymentById,
    getBorrowPaymentByMemberId,
    addBorrowPaymentData,
    updateBorrowPaymentData,
    deleteBorrowPaymentData,
};
