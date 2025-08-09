const connection = require("../../connection/connection");
const mysqldump = require('mysqldump');

const Backup = async (req, res) => {
    try {
        const sqlDump = await mysqldump({
            connection: {
                host: 'localhost',
                user: 'root',
                password: '',
                database: 'valudaaa_cash_flow',
            },
            dumpToFile: null, // Direct response
        });

        res.setHeader('Content-Disposition', 'attachment; filename=backup.sql');
        res.setHeader('Content-Type', 'application/sql');
        res.send(sqlDump.dump.schema + sqlDump.dump.data);
    } catch (error) {
        console.error("Backup Error:", error);
        res.status(500).json({ message: "Backup failed" });
    }
};

module.exports = { Backup }