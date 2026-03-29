const db = require('./db');

async function seed() {
    try {
        await db.initialize();
        console.log('Connected to DB');

        // Let's get the first customer
        const userRes = await db.execute(`SELECT id, name FROM Users WHERE role = 'Customer' FETCH FIRST 1 ROWS ONLY`);
        
        if (userRes.rows.length === 0) {
            console.log('No customers found to add a plan to!');
            process.exit(0);
        }

        const customer = userRes.rows[0];
        console.log('Found customer:', customer.NAME, 'ID:', customer.ID);

        // Generate a random policy number
        const policyNumber = 'POL-' + Math.floor(Math.random() * 100000);

        await db.execute(
            `INSERT INTO PlanInformation (customer_id, plan_name, policy_number, coverage_amount, status)
             VALUES (:1, :2, :3, :4, 'Active')`,
            [customer.ID, 'Premium Corporate Health Plan', policyNumber, 500000]
        );

        console.log('Successfully minted a new active policy for', customer.NAME);
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seed();
