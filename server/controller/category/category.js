const connection = require("../../connection/connection");
const mysqldump = require('mysqldump');

const getCategoryData = (req, res) => {
    try {
        const q = `
        SELECT c1.id, c1.name AS category_name, c1.sub_category, c2.name AS sub_category_name 
        FROM cf_category c1
        LEFT JOIN cf_category c2 ON c1.sub_category = c2.id        `;

        // const q = "SELECT * FROM cf_category"
        connection.query(q, (err, data) => {
            if (err) {
                return res.status(500).json({ error: "Database error" });
            }
            return res.json(data);
        });
    } catch (error) {
        console.log(error);
    }
};

const getCategoryById = async (req, res) => {
    try {
        const q = "SELECT * FROM cf_category WHERE id = ?";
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

const addCategoryData = async (req, res) => {
    try {
        const { name, sub_category } = req.body;

        const sql = "INSERT INTO cf_category (name, sub_category ) VALUES ( ?, ?)";
        const values = [name, sub_category];

        console.log(values);
        await connection.query(sql, values);
        res.sendStatus(200);
    } catch (error) {
        console.error("Error Adding Data", error);
        res.status(500).send("Internal Server Error");
    }
};

const updateCategoryData = async (req, res) => {
    const { id } = req.params;
    const { name, sub_category } = req.body;

    try {
        const sql = `
              UPDATE cf_category SET 
                  name = ?,
                  sub_category = ?  
                  WHERE id = ?
          `;

        const values = [name, sub_category, id];
        console.log(values);

        await connection.query(sql, values);

        res.status(200).json({ message: " updated successfully" });
    } catch (error) {
        console.error("Error updating :", error);
        res.status(500).json({ error: "Failed to update " });
    }
};

const deleteCategoryData = (req, res) => {
    const { id } = req.params;

    const query = "DELETE FROM cf_category WHERE id = ?";

    connection.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error deleting category:", err);
            return res.status(500).json({ message: "Category Not Deleted... Already Used In Any Payment" });
        }

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Category not found or already deleted" });
        }

        res.json({ message: "Category deleted successfully" });
    });
};



module.exports = {
    getCategoryData,
    getCategoryById,
    updateCategoryData,
    addCategoryData,
    deleteCategoryData,
};
