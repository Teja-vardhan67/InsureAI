const db = require('./db');
const fs = require('fs');

async function dumpDatabase() {
    try {
        console.log('Connecting to database...');
        await db.initialize();

        const dump = {
            Users: [],
            Availability: [],
            Appointments: []
        };

        // Get Users
        const usersResult = await db.execute(`SELECT * FROM Users`, [], { outFormat: 4002 });
        dump.Users = usersResult.rows;

        // Get Availability
        const availResult = await db.execute(`SELECT * FROM Availability`, [], { outFormat: 4002 });
        dump.Availability = availResult.rows;

        // Get Appointments
        const apptResult = await db.execute(`SELECT * FROM Appointments`, [], { outFormat: 4002 });
        dump.Appointments = apptResult.rows;

        // Write to file
        fs.writeFileSync('database_dump.json', JSON.stringify(dump, null, 4));
        console.log('✅ Success! All database info has been saved to "database_dump.json" in this server folder!');

        process.exit(0);
    } catch (err) {
        console.error('Error dumping database:', err);
        process.exit(1);
    }
}

dumpDatabase();
