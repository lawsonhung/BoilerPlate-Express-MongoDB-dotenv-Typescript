import express from "express";
import userCTRL from "../controller/userController.js";

const router = express.Router();

router
  .route("/")
  // Same as .post("/", userCTRL.createUser)
  .post(userCTRL.createUser)
  .get(userCTRL.getAll);

router
  .route("/:id")
  .patch(userCTRL.patchOne)
  .delete(userCTRL.deleteOne)
  .get(userCTRL.getOne);

export default router;