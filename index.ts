import express, { Express, Request, Response } from "express";
// import { connectDatabase } from "./config/database";
import dotenv from "dotenv";
dotenv.config();
// import {prefixAdmin} from "./config/system";
// import {routesClient} from "./routes/client/index.route";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import methodOverride from "method-override";
import session from "express-session";
import flash from "express-flash";
// import { routesAdmin } from "./routes/admin/index.route";
import path from "path";
const app: Express = express();
// import sequelize from  "./config/database";
import { routeClient } from "./routes/client/index.route";
import { routeAdmin } from "./routes/admin/index.route";
import prefixAdmin from "./config/system";
import Mongo from "./config/database";
// import categoryModel from "./models/test.model";

// dotenv.config(); //Neu de cho nay, sequelize khong su dung duoc process.env vi chi bien dich tu dau den dong 15

app.use(express.static(`${__dirname}/public`)); // Nhung folder FE vao project
// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded({ extended: false }));
// app.use(bodyParser.urlencoded())
// parse application/json
app.use(bodyParser.json())
app.set("views", "./views");
app.set('view engine', "pug");

// Nhung flash
app.use(session({
  secret: 'keyboard cat',            // Chuỗi dùng để ký session ID
  resave: false,                    // Không lưu session nếu không có thay đổi
  saveUninitialized: false,         // Chỉ lưu session khi có dữ liệu
  cookie: { maxAge: 60000 }         // Không yêu cầu HTTPS cho cookie (chỉ dùng cho môi trường phát triển)
}));

declare global {
  namespace Express {
    interface Request {
      flash(messageType: string, message?: string): void;
      flash(messageType: string): string[];
    }
  }
}

app.use(cookieParser('ThiBeo'));
app.use(session({ cookie: { maxAge: 60000 }}));
app.use(flash());
// End Nhung flash

app.locals["prefix"] = prefixAdmin;
//Nhung tinymce
app.use('/tinymce', express.static(path.join(__dirname, 'node_modules', 'tinymce')));
// sequelize; //Connect to my database


Mongo();
routeClient(app);
routeAdmin(app);

app.listen(3001, () => {
  console.log("Ket noi cong 3001");
});