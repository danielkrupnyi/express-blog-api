import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from './app';

dotenv.config();

const PORT = process.env.PORT || 5000;
const DATABASE_URL = process.env.DATABASE_URL || '';

async function main() {
	try {
		await mongoose.connect(DATABASE_URL);
		app.listen(PORT, () =>
			console.log(`Server is working on port: ${PORT}`)
		);
	} catch (err) {
		console.error(err);
	}
}

main();
