import mongoose from "mongoose";
import dns from "node:dns"
// dns.setDefaultResultOrder("ipv4first")
dns.setServers(['8.8.8.8', '1.1.1.1']);

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb+srv://mytownadmin:MyTown4442@cluster0.se6giq3.mongodb.net/mytownshopping?retryWrites=true&w=majority&appName=Cluster0")
    
    console.log(`MongoDB is connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Database connection failed");
    console.log(error.message);
    process.exit(1);
  }
};

export default connectDB;