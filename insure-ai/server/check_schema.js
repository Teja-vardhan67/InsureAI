const db = require('./db');

async function check() {
    try {
        await db.initialize();
        const res = await db.execute(`
            SELECT column_name, data_type 
            FROM user_tab_cols 
            WHERE table_name = 'USERS'
        `, [], { outFormat: 4002 });
        
        console.log("=== USERS TABLE COLUMNS ===");
        console.log(JSON.stringify(res.rows, null, 2));
    } catch(err) {
        console.error(err);
    } finally {
        await db.close();
    }
}
check();
