import { Request, Response } from "express"


export const index = async (req: Request, res: Response) => {
  // You can add MongoDB/Mongoose queries here for dashboard statistics if needed in the future
  res.render("admin/pages/home/index.pug", {
    pageTitle: "Trang dashboard",
    account: {},
    statistic: {},
    role: {}
  });
  // res.send("oke");
};