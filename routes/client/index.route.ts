import { routeCart } from "./cart.route";
import { routeCategory } from "./category.route";
import { routeHome } from "./home.route";
import { routeOrder } from "./order.route";
import { routeTours } from "./tours.route";
import { routeAbout } from "./about.route";
import { routeUser } from "./user.route";
import { setUserToLocals } from '../../middlewares/client/user.middlerware'

export const routeClient = (app) => {
  app.use(setUserToLocals);
  app.use("", routeHome);
  app.use("/tours", routeTours);
  app.use("/categories", routeCategory);
  app.use("/cart", routeCart);
  app.use("/order", routeOrder);
  app.use("/about", routeAbout);
  app.use("/user", routeUser);
}