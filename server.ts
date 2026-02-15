import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { AppDataSource } from "./config/data-source";

const PORT = 5000;

AppDataSource.initialize()
  .then(() => {
    console.log("Database connected ✅");

    app.listen(PORT, () => {
      console.log(`Running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => console.log(error));
