const db = require('./db');

async function testAgents() {
    try {
        await db.initialize();
        console.log('DB connected');
        const sql = `SELECT id, name, email, role FROM Users`;
        const result = await db.execute(sql, [], { outFormat: 4002 });
        console.log('All Users:', result.rows);

        const sql2 = `SELECT id, name, email FROM Users WHERE role = 'Agent'`;
        const result2 = await db.execute(sql2, [], { outFormat: 4002 });
        console.log('Agents from query:', result2.rows);

        process.exit(0);
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}

testAgents();
