const connection = require("../../connection/connection");

const getMemberData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_member_master";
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

const getMemberById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_member_master WHERE id = ?";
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

const addMemberData = async (req, res) => {
    try {
        const {
            fname,
            mname,
            lname,
            nickname,
            address,
            mobile_no,
            alt_mobile_no,
            email,
            aadhar_card,
            bank_ac,
            ifsc,
            add_by,
            date,
            update_by,
            update_date,
        } = req.body;

        const sql =
            "INSERT INTO cf_member_master (fname,mname,lname,nickname,address, mobile_no,alt_mobile_no,email,aadhar_card,bank_ac,ifsc,add_by,date,update_by,update_date ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
        const values = [
            fname,
            mname,
            lname,
            nickname,
            address,
            mobile_no,
            alt_mobile_no,
            email,
            aadhar_card,
            bank_ac,
            ifsc,
            add_by,
            date,
            update_by,
            update_date,
        ];

        console.log(values);
        await connection.query(sql, values);
        res.sendStatus(200);
    } catch (error) {
        console.error("Error Adding Data", error);
        res.status(500).send("Internal Server Error");
    }
};

const updateMemberData = async (req, res) => {
    const { id } = req.params;
    const {
        fname,
        mname,
        lname,
        nickname,
        address,
        mobile_no,
        alt_mobile_no,
        email,
        aadhar_card,
        bank_ac,
        ifsc,
        add_by,
        date,
        update_by,
        update_date,
    } = req.body;

    try {
        const sql = `
              UPDATE cf_member_master SET                  
                 fname = ?,mname= ?,lname= ?,nickname= ?,address= ?, mobile_no= ?,alt_mobile_no= ?,email= ?,aadhar_card= ?,bank_ac= ?,ifsc= ?,add_by= ?,date= ?,update_by= ?,update_date= ?
                  WHERE id = ?
          `;

        const values = [
            fname,
            mname,
            lname,
            nickname,
            address,
            mobile_no,
            alt_mobile_no,
            email,
            aadhar_card,
            bank_ac,
            ifsc,
            add_by,
            date,
            update_by,
            update_date,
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

const deleteMemberData = async (req, res) => {
    const id = req.params.id;
    try {
        const query = "DELETE FROM cf_member_master WHERE id = ?";
        connection.query(query, [id], (err, results) => {
            if (err) {
                console.error("Error deleting Member:", err);
                return res.status(500).json({ message: "Member Not Deleted... Member Has Some Payments Data Or It May be Bail of Any Member" });
            } else {
                res.json({ message: " deleted successfully" });
            }
        });
    } catch (error) {
        console.log(err);
    }
};

module.exports = {
    getMemberData,
    getMemberById,
    updateMemberData,
    addMemberData,
    deleteMemberData,
};
