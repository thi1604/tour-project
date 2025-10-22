import { Request, Response } from "express";
import CategoryModel from "../../models/category.model";

export const index = async (req: Request, res: Response) => {
  const listCategory = await CategoryModel.find({
    status: "active"
  });

  res.render("client/pages/category/index.pug", {
    pageTitle: "Danh mục tour du lịch",
    categories: listCategory
  });
};