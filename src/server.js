import express from "express";
import { config } from "dotenv"
// importing routes;
import movieRoutes from "./routes/movieRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import watchlistRoutes from "./routes/watchlistRoutes.js"
// importing DB's
import { connectDB, disconnectDB } from "./config/db.js";

config();
connectDB

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Applying the routes;
app.use("/movies", movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchlistRoutes);

const PORT = 5001;
const server = app.listen(PORT, () =>{
    console.log(`Server is running on ${PORT}`) 
})

process.on("unhandleRejection", async(err) =>{
    console.error("unhandled Rejection:", err);
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
    })
})

process.on("uncaughtException", async(err) => {
    console.error("uncaught Exception:", err);
    await disconnectDB();
    process.exit(1)
})

process.on("SIGTERM",  async() =>{
    console.log("SIGTERM recieved, shutting down gracefully");
    server.close(async() =>{
        await disconnectDB();
        process.exit(0);
    })
})  