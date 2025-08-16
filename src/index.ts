import express, { Request, Response } from "express";
import dotenv from "dotenv";

const app = express();

app.get("/", function (_: Request, res: Response) {
    res.send("<h1>Hello fucker</h1>");
});

app.listen(3000);
