const connection = require("../../../connection/connection");

const getFundPaymentData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_main_payment";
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

const getFundPaymentById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_main_payment WHERE id = ?";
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

const getFundPaymentByMemberId = async (req, res) => {
    try {
        const q = `
            SELECT cf_main_payment.*,
            DATE_FORMAT(date, '%d-%m-%Y') AS date,
            cf_category.name
            FROM cf_main_payment 
            JOIN cf_category ON cf_main_payment.c_id = cf_category.id
            WHERE cf_main_payment.m_id = ?`;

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

const addFundPayment = async (req, res) => {
    try {
        const {
            amount,
            c_id,
            m_id,
            collected_by,
            collected_user,
            date,
            note,
        } = req.body;

        const sql =
            "INSERT INTO cf_main_payment (amount,c_id,m_id,collected_by,collected_user,date,note) VALUES (?, ?, ?, ?, ?, ?, ?)";
        const values = [
            amount,
            c_id,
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

const updateFundPayment = async (req, res) => {
    const { id } = req.params;
    const {
        amount,
        c_id,
        m_id,
        collected_by,
        collected_user,
        date,
        note,
    } = req.body;

    try {
        const sql = `
              UPDATE cf_main_payment SET                  
                   amount= ?,c_id = ?,m_id = ?,collected_by = ?,collected_user = ?,date = ?,note= ?WHERE id = ?
          `;

        const values = [
            amount,
            c_id,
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

const deleteFundPayment = async (req, res) => {
    const id = req.params.id;
    try {
        const query = "DELETE FROM cf_main_payment WHERE id = ?";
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
    getFundPaymentData,
    getFundPaymentById,
    getFundPaymentByMemberId,
    addFundPayment,
    deleteFundPayment,
    updateFundPayment,
};