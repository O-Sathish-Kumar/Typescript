"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const dbconnection_1 = require("./dbconnection");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT ?? 4000;
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/uploads", express_1.default.static("uploads"));
app.use("/api", user_routes_1.default);
// start DB then server
dbconnection_1.AppDataSource.initialize()
    .then(() => {
    console.log('DB connected');
    const port = process.env.PORT ?? 4000;
    app.listen(port, () => console.log(`Server running on ${port}`));
})
    .catch((err) => console.error('DB init error', err));
