import { Client } from "pg"
import 'dotenv/config'

const password = process.env.PASSWORD;

const client = new Client({
        host: 'localhost',
        port: 5432,
        database: 'postgres',
        user: 'postgres',
        password: password,
    });

async function main() {

    // BAD WAY TO WRITE THE QUERY
    try {
        await client.connect();
        const table = 
                `CREATE TABLE IF NOT EXISTS users (
                    id SERIAL PRIMARY KEY,
                    username VARCHAR(50) UNIQUE NOT NULL,
                    email VARCHAR(255) UNIQUE NOT NULL,
                    password VARCHAR(255) NOT NULL,
                    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
                )`;
        await client.query(table);
        console.log("Table created successfully");

        const insertQuery = `INSERT INTO 
                            users (username, email, password) 
                            VALUES ('Rishabh', 'rishabh@gmail.com', 'Rishabh1234')`;
        await client.query(insertQuery);
        console.log('insertion successfull');
    }
    catch(err) {
        console.error(err);
    }
    finally {
        await client.end();
    }

}
async function insertData(username: string, email: string, password: string) {

    try {
        await client.connect();
        const insertQuery = `INSERT INTO 
                            users (username, email, password)
                            VALUES ($1, $2, $3)`;  
        const values = [ username, email, password ];
        await client.query(insertQuery, values);
        console.log("Inserted successfully");
    }
    catch(err) {
        console.error(err);
    }
    finally {
        await client.end();
    }
}

async function getUser(email: string) {

    try {
        await client.connect();

        const query = `SELECT * FROM users WHERE email = $1`;
        const value = [ email ];
        const result = await client.query(query, value);

        if(result.rows.length > 0) {
            console.log(`User found`);
            return result.rows[0];
        }
        else {
            console.log(`No user was found with this email`);
            return null;
        }

    }
    catch(err) {
        console.log(err);
    }
    finally {
        await client.end();
    }
}

const user = await getUser("random@gmail.com");
console.log(user);
// insertData("randomuser", "random@gmail.com", "random123");
// main();
