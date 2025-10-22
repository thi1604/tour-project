import { Request, Response } from "express";
import CategoryModel from "../../models/category.model";

export const index = async (req: Request, res: Response) => {
  const listCategory = await CategoryModel.find({
    deleted: false,
    status: "active"
  }).lean();

  res.render("admin/pages/tours-category/index.pug", {
    pageTitle: "Trang danh mục tour",
    listRecord: listCategory
  });
};