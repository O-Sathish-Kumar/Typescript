import 'reflect-metadata';
import express from 'express';
import dotenv from 'dotenv';
import userRoutes from "./routes/user.routes";
import {AppDataSource} from './dbconnection';
dotenv.config();

const app = express();
const port = process.env.PORT ?? 4000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static("uploads"));

app.use("/api", userRoutes);

// start DB then server
AppDataSource.initialize()
  .then(() => {
    console.log('DB connected');
    const port = process.env.PORT ?? 4000;
    app.listen(port, () => console.log(`Server running on ${port}`));
  })
  .catch((err) => console.error('DB init error', err));

