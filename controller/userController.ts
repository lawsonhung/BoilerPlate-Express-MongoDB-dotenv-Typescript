import { type Request, type Response } from "express";
import db from "../db/conn.js";
import { ObjectId } from "bson";

const createUser = async (req: Request, res: Response) => {
  const { first_name, last_name, username } = req.body;

  if (!first_name || !last_name || !username) {
    return res.status(400).json({ error: "Insufficient data" });
  };

  let collection = db.collection("users");

  let result = await collection.insertOne(req.body);

  res.json(result)
};

const getAll = async (req: Request, res: Response) => {
  let collection = db.collection("users");

  let results = await collection.find({}).toArray();

  res.json(results);
};

const patchOne = async (req: Request, res: Response) => {
  let collection = db.collection("users");
  let query = { _id: new ObjectId(String(req.params.id)) };
  let update = { $set: req.body };

  let result = await collection.updateOne(query, update);

  res.json(result);
};

const deleteOne = async (req: Request, res: Response) => {
  let collection = db.collection("users");
  let query = { _id: new ObjectId(String(req.params.id)) };

  let result = await collection.deleteOne(query);

  res.json(result);
};

const getOne = async (req: Request, res: Response) => {
  let collection = db.collection("users");
  let query = { _id: new ObjectId(String(req.params.id)) };

  let result = await collection.findOne(query);

  res.json(result);
}

export default { createUser, getAll, patchOne, deleteOne, getOne };