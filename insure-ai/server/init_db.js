const oracledb = require('oracledb');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const dbConfig = {
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    connectString: process.env.DB_CONNECT_STRING
};

// Enable Thick Mode to support older Oracle versions (like 11g)
try {
    oracledb.initOracleClient();
} catch (err) {
    console.log('Thick mode initialization failed. Falling back to Thin mode (might not work for old DBs).');
}

async function run() {
    let connection;

    try {
        console.log('Connecting to Oracle Database...');
        connection = await oracledb.getConnection(dbConfig);
        console.log('Connected!');

        // Read the schema file
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        // Split by '/' which is the standard separator in the file we created
        const statements = schemaSql.split('/').map(s => s.trim()).filter(s => s.length > 0);

        for (const statement of statements) {
            try {
                await connection.execute(statement);
                console.log('Executed schema block successfully.');
            } catch (err) {
                console.error('Error executing block:', err.message);
            }
        }

        console.log('Database initialization complete!');

    } catch (err) {
        console.error('Error initializing database:', err);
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

run();
