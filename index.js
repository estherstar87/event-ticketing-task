import express from 'express';
import chalk from 'chalk';
import userscontroller from "./controllers/userscontroller.js"

const event = express();

event.use("/users", userscontroller)

event.use(express.json())

event.listen(3003, () => {
    console.log(chalk.green(`server running on http:localhost:3003`))
})