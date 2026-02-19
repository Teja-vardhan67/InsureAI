const oracledb = require('oracledb');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

// Configuration for Oracle DB
const dbConfig = {
    user: process.env.DB_USER || "system",
    password: process.env.DB_PASSWORD || "password",
    connectString: process.env.DB_CONNECT_STRING || "localhost/XE"
};

// Enable Thick Mode for older Oracle DB support
try {
    oracledb.initOracleClient();
} catch (err) {
    // Ignore error if already initialized or if client not found (will fall back to Thin mode)
    console.log('Thick mode initialization failed, falling back to Thin mode.');
}

async function initialize() {
    try {
        // Create a connection pool which will be faster for multiple requests
        await oracledb.createPool(dbConfig);
        console.log('Connection pool started for Oracle Database');
    } catch (err) {
        console.error('init() error: ' + err.message);
        throw err;
    }
}

async function close() {
    await oracledb.getPool().close(0);
}

// Helper function to execute SQL
// Helper function to execute SQL
async function execute(sql, binds = [], options = {}) {
    let connection;
    try {
        // Get a connection from the pool
        connection = await oracledb.getConnection();

        // Ensure autoCommit is enabled for INSERT/UPDATE/DELETE
        if (options.autoCommit === undefined) {
            options.autoCommit = true;
        }

        // console.log('Executing:', sql); // Uncomment for debugging

        const result = await connection.execute(sql, binds, options);
        return result;
    } catch (err) {
        console.error('Execute Error:', err);
        throw err;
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

module.exports = {
    initialize,
    close,
    execute
};
