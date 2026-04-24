import mongoose from "mongoose";

export const dbConnection = () => {
    mongoose.connect(process.env.MONGO_URL, {
        dbName: "Hospital_Management_System",
    })
    .then(() => {
        console.log("Connected to database");
    })
    .catch((error) => {
        console.error(`Error occured while connecting to database: ${error.message}`);
    });
};
