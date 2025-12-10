import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
const DB_NAME = process.env.DB_NAME || "game_collection_db";
const COLLECTION_NAME = "games";

let client = null;
let db = null;

export async function connectDatabase() {
  try {
    if (!client) {
      client = new MongoClient(MONGODB_URI);
      await client.connect();
      db = client.db(DB_NAME);
      console.log(`✅ Connecté à MongoDB: ${DB_NAME}`);
    }
    return db;
  } catch (error) {
    console.error('❌ Erreur de connexion à MongoDB:', error);
    throw error;
  }
}

export async function getCollection() {
  if (!db) {
    await connectDatabase();
  }
  return db.collection(COLLECTION_NAME);
}

export async function closeDatabase() {
  if (client) {
    await client.close();
    console.log('✅ Connexion MongoDB fermée');
  }
}

export { DB_NAME, COLLECTION_NAME };

