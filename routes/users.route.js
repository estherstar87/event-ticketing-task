import express from 'express'
import {
    getAllusers,
    getUserId,
    addNewUser,
    updateUserById,
    deleteUser 

} from"../controller/userController.js"

const route = express.Router();

route.get("/allUsers", getAllusers);
route.get("/:id", getUserId);
route.post("/addNewUser", addNewUser);
route.put("/update/:id", updateUserById);
route.delete("/delete/:id", deleteUser);

export default route;
