const connection = require("../../../connection/connection");

const getReFundPaymentData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_main_payment_return";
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

const getReFundPaymentById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_main_payment_return WHERE id = ?";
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

const getReFundPaymentByMemberId = async (req, res) => {
    try {
        const q = `
            SELECT cf_main_payment_return.*,
            DATE_FORMAT(date, '%d-%m-%Y') AS date 
            FROM cf_main_payment_return 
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


const addReFundPayment = async (req, res) => {
    try {
        const {
            amount,
            c_id,
            m_id,
            return_by,
            returned_user,
            date,
            note,
            withdrawer_name,
            mobile_no
        } = req.body;

        const sql =
            "INSERT INTO cf_main_payment_return (amount, c_id, m_id, return_by, returned_user, date, note, withdrawer_name, mobile_no) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const values = [
            amount,
            c_id,
            m_id,
            return_by,
            returned_user,
            date,
            note,
            withdrawer_name,
            mobile_no
        ];

        console.log(values);
        await connection.query(sql, values);
        res.sendStatus(200);
    } catch (error) {
        console.error("Error Adding Data", error);
        res.status(500).send("Internal Server Error");
    }
};

const updateReFundPayment = async (req, res) => {
    const { id } = req.params;
    const {
        amount,
        c_id,
        m_id,
        return_by,
        returned_user,
        date,
        note,
        withdrawer_name,
        mobile_no
    } = req.body;

    try {
        const sql = `
              UPDATE cf_main_payment_return SET                  
                   amount= ?, c_id = ?, m_id = ?, return_by = ?, returned_user = ?, date = ?, note= ?, withdrawer_name = ?, mobile_no = ? WHERE id = ?
          `;

        const values = [
            amount,
            c_id,
            m_id,
            return_by,
            returned_user,
            date,
            note,
            withdrawer_name,
            mobile_no,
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

const deleteReFundPayment = async (req, res) => {
    const id = req.params.id;
    try {
        const query = "DELETE FROM cf_main_payment_return WHERE id = ?";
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
    getReFundPaymentData,
    getReFundPaymentById,
    getReFundPaymentByMemberId,
    addReFundPayment,
    deleteReFundPayment,
    updateReFundPayment,
};