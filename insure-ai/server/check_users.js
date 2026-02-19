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

async function checkUsers() {
    let connection;
    try {
        console.log('Connecting directly to Oracle...');
        connection = await oracledb.getConnection(dbConfig);
        console.log('Connected!');

        console.log('Querying Users table...');
        const result = await connection.execute(
            'SELECT id, name, email, role, created_at FROM Users ORDER BY created_at DESC',
            [],
            { outFormat: oracledb.OUT_FORMAT_OBJECT }
        );

        console.log('------------------------------------------------');
        console.log(`Found ${result.rows.length} users:`);
        console.log('------------------------------------------------');

        result.rows.forEach(row => {
            console.log(JSON.stringify(row));
        });

        console.log('------------------------------------------------');

    } catch (err) {
        console.error('Error:', err);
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

checkUsers();
