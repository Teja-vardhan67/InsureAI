const oracledb = require('oracledb');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const dbConfig = {
    user: process.env.DB_USER || "c##insure_ai",
    password: process.env.DB_PASSWORD || "password123",
    connectString: process.env.DB_CONNECT_STRING || "localhost/XE"
};

try {
    oracledb.initOracleClient();
} catch (err) {
    console.log('Thick mode failed, trying thin mode...');
}

async function updateDb() {
    let connection;
    try {
        connection = await oracledb.getConnection(dbConfig);
        console.log('Connected to Oracle Database.');

        const alterStatements = [
            "ALTER TABLE Users ADD is_verified NUMBER DEFAULT 0",
            "ALTER TABLE Users ADD verification_token VARCHAR2(255)",
            "ALTER TABLE Users ADD reset_token VARCHAR2(255)",
            "ALTER TABLE Users ADD reset_token_expiry TIMESTAMP"
        ];

        for (const sql of alterStatements) {
            try {
                await connection.execute(sql);
                console.log(`Executed: ${sql}`);
            } catch (e) {
                // If column exists (ORA-01430), ignore it
                if (e.errorNum === 1430) {
                    console.log(`Column already exists: ${sql}`);
                } else {
                    console.error(`Error executing ${sql}:`, e.message);
                }
            }
        }

    } catch (err) {
        console.error('Connection error:', err);
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
}

updateDb();
