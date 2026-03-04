const db = require('./db');
const fs = require('fs');

async function testAgents() {
    try {
        await db.initialize();
        console.log('DB connected');
        const sql = `SELECT id, name, email, role FROM Users`;
        const result = await db.execute(sql, [], { outFormat: 4002 });

        const sql2 = `SELECT id, name, email FROM Users WHERE role = 'Agent'`;
        const result2 = await db.execute(sql2, [], { outFormat: 4002 });

        fs.writeFileSync('output.json', JSON.stringify({
            allUsers: result.rows,
            agentsQuery: result2.rows
        }, null, 2));

        console.log('Done!');
        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

testAgents();
