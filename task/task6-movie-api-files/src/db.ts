import mongoose from "mongoose";
import { MONGO_URI } from "./config.js";
import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);


// Connexion à la base de données MongoDB

export async function connectToDatabase() : Promise<void> {
 try {
 if(!MONGO_URI) {
    throw new Error("MONGO_URI is not defined in the .env file.");
 }
  await mongoose.connect(MONGO_URI);
}
 catch (error) {
    console.error("Erreur de connexion à la base de données :", error);
  }
}  