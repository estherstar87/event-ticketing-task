import express from 'express';
import chalk from 'chalk';

const event = express();

event.use(express.json())

event.listen(3003, () => {
    console.log(chalk.green(`server running on http:localhost:3003`))
})