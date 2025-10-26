import express from "express";
import * as controller from "../../controllers/client/about.controller";
const route = express.Router();

route.get("", controller.index);

export const routeAbout = route;
