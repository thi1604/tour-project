import { Request, Response } from "express";
import CategoryModel from "../../models/category.model";

export const index = async (req: Request, res: Response) => {
  // Lấy 3 danh mục từ database
  const categories = await CategoryModel.find({ deleted: false, status: "active" }).limit(3).lean();
  res.render("client/pages/home/index.pug", {
    pageTitle: "Trang chủ Top Travel",
    categories: categories
  });
};