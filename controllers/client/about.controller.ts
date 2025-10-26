import { Request, Response } from "express";

export const index = async (req: Request, res: Response) => {
  res.render("client/pages/about/index.pug", {
    pageTitle: "Giới thiệu về chúng tôi"
  });
};
