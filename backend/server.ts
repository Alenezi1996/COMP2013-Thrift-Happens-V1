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

//Post route to add a clothing item to the DB

server.post("/data", async (request, response) => {
  console.log(request.body);
  const {
    id,
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  } = request.body;
  const newArticle = new ClothesItem({
    id,
    name,
    image,
    fit,
    category,
    size,
    color,
    description,
    price,
    quantity,
    itemQuantity,
  });
  try {
    await newArticle.save();
    response.status(201).send({
      message: `The new Item with id ${id} has been added successfully`,
    });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//DELETE route to delete one clothes article
server.delete("/data/:id", async (request, response) => {
  //because param will convert the id to a string, we have to reconvert it to a number
  //to abide by model schema
  const id = Number(request.params.id);
  try {
    await ClothesItem.findOneAndDelete({ id });
    response
      .status(201)
      .send({ message: `Item with id ${id} has been successfully deleted` });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});

//PATCH route to edit one clothes article by id
server.patch("/data/:id", async (request, response) => {
  const id = Number(request.params.id);
  const clothesArticle = request.body;
  console.log(clothesArticle);
  try {
    await ClothesItem.findOneAndUpdate({ id }, { ...clothesArticle });
    response
      .status(201)
      .send({ message: `Item with id ${id} has been successfully edited` });
  } catch (error) {
    console.log(error);
    response.status(500).send(error);
  }
});
