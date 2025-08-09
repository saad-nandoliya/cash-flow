const connection = require("../../connection/connection");

const getUserData = (req, res) => {
    try {
        const q = "SELECT * FROM cf_auth_info";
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

const getUserById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_auth_info WHERE id = ?";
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

const addUserData = async (req, res) => {
    try {
        const { name, number, email, username, password, is_admin } = req.body;

        const sql =
            "INSERT INTO cf_auth_info (name, number,email,username,password,is_admin ) VALUES ( ?,?,?,?,?,?)";
        const values = [name, number, email, username, password, is_admin];

        console.log(values);
        await connection.query(sql, values);
        res.sendStatus(200);
    } catch (error) {
        console.error("Error Adding Data", error);
        res.status(500).send("Internal Server Error");
    }
};

const updateUserData = async (req, res) => {
    const { id } = req.params;
    const { name, number, email, username, password, is_admin } = req.body;

    try {
        const sql = `
              UPDATE cf_auth_info SET                   
              name = ?, number= ?,email= ?,username= ?,password= ?,is_admin= ?   
                  WHERE id = ?
          `;

        const values = [name, number, email, username, password, is_admin, id];
        console.log(values);

        await connection.query(sql, values);

        res.status(200).json({ message: " updated successfully" });
    } catch (error) {
        console.error("Error updating :", error);
        res.status(500).json({ error: "Failed to update " });
    }
};

const deleteUserData = async (req, res) => {
    const id = req.params.id;
    try {
        const query = "DELETE FROM cf_auth_info WHERE id = ?";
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
    getUserData,
    getUserById,
    updateUserData,
    addUserData,
    deleteUserData,
};
