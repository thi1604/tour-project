import express from "express";
import * as controller from "../../controllers/client/user.controller";
const route = express.Router();

route.get("/signup", controller.register);
route.post("/signup", controller.registerPost);
route.get("/logout", controller.logout);
route.get("/login", controller.login);
route.post("/login", controller.loginPost);

export const routeUser = route;
