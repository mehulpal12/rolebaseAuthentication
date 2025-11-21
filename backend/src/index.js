import dotenv from "dotenv";
import mongoose from "mongoose";

import connectDB from "./db/index.js";
import { app } from "./app.js";

dotenv.config({
    path: "./.env",
});
connectDB().then(() => {
    app.on("error", (err) => {
        console.error("Server error:", err);
        throw err;
    });
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server running on port ${process.env.PORT || 8000}`);
    });
}).catch((error) => {
    console.error("Database connection failed", error);
    process.exit(1);
});








// import express from "express";

// const app = express();

// const connectDB = async () => {
//   try {
//     await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
//     app.on("error", (err) => {
//       console.error("Server error:", err);
//       throw err;
//     });
//      app.listen(process.env.PORT, () => {
//       console.log(`Server running on port ${process.env.PORT}`);
//     });
//   } catch (error) {
//     console.error("MongoDB connection error:", error);
//     process.exit(1);
//   }
// };
// connectDB();
// export default connectDB;