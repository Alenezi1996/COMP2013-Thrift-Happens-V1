//Backend server for Thrift Happens online shop
//import
import express, { request, response, type Express } from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";

//constants variable
const server: Express = express();
const port: Number = 3000;
const { MONGO_URI } = process.env;
//MIDDLeiware
server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(cors());

//connect to DB and start the server

if (!MONGO_URI) {
  throw new Error("MONGO URI is not found in .env file");
}
mongoose
  .connect(MONGO_URI)
  .then(() =>
    server.listen(port, () => {
      console.log(`Connected to DB\nsServer is Listing on port ${port}`);
    }),
  )
  .catch((error) => console.log(error));

//Routes
server.get("/", (request, response) => {
  response.send("server is live");
});

//GET data api route
server.get("/data", async (request, response) => {
  try {
    const data = await ClothesItem.find();
    response.status(200).send(data);
  } catch (error) {
    console.log();
    response.status(500).send(error);
  }
});
