import { Client } from "pg";
import "dotenv/config"

const password = process.env.PASSWORD;

interface User {
    username: string,
    email: string,
    password: string,
    city: string,
    country: string,
    street: string,
    pincode: string

}
async function insertUserAndAddress(userDetails: User) {

    const client = new Client({
        host: 'localhost',
        port: 5432,
        database: 'postgres',
        user: 'postgres',
        password: password,
    });

    try {
        await client.connect();

        await client.query('BEGIN');

        const insertUserText = `
            INSERT INTO users (username, email, password)
            VALUES ($1, $2, $3)
            RETURNING id;
        `;
        const userRes = await client.query(insertUserText, [userDetails.username, userDetails.email, userDetails.password]);
        const userId = userRes.rows[0].id;

        const insertAddressText = `
            INSERT INTO addresses (user_id, city, country, street, pincode)
            VALUES ($1, $2, $3, $4, $5);
        `;
        await client.query(insertAddressText, [userId, userDetails.city, userDetails.country, userDetails.street, userDetails.pincode]);
        await client.query('COMMIT');

        console.log("User and address inserted successfully");
    }
    catch(err) {
        await client.query('ROLLBACK');
        console.error(`Error while executing the transaction`, err);
        throw err;
    }
    finally {
        client.end();
    }
}

const user: User = {
    username: 'rishabh sharma',
    email: 'rishabhsharma@gmail.com',
    password: 'randomsecretpassword',
    city: 'Haldwani',
    country: 'India',
    street: 'XYZ',
    pincode: '263139'
}

insertUserAndAddress(user);
