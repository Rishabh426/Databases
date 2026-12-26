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
main();
