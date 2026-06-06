import express from "express";
import { getJobs } from "./jobs.controller.js";

const freeJobRouter = express.Router();

freeJobRouter.get("/search", getJobs);

export default freeJobRouter;