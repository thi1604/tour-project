import { Request, Response } from "express";
import CategoryModel from "../../models/category.model";
import TourModel from "../../models/tour.model";
import slugify from "slugify";
import { generateTourCode } from "../../helpers/generate.helper";
import ToursCategoryModel from "../../models/tours-category.model";

export const index = async (req: Request, res: Response) => {
  const listTours = await TourModel.find({
    deleted: false,
    status: "active"
  }).lean();

  listTours.forEach(item => {
    try {
      const images = JSON.parse(item["images"]);
      item["images"] = Array.isArray(images) ? images[0] : images;
    } catch {
      item["images"] = item["images"];
    }
  });

  res.render("admin/pages/tours/index.pug", {
    pageTitle: "Trang danh sách tours",
    listProducts: listTours
  });
};

export const creat = async (req: Request, res: Response) => {
  const listCategory = await CategoryModel.find({
    deleted: false,
    status: "active"
  }, { _id: 1, title: 1, slug: 1 }).lean();

  res.render("admin/pages/tours/create.pug", {
    pageTitle: "Tạo tour",
    listCategory: listCategory
  });
}

export const creatPost = async (req: Request, res: Response) => {
  if (!req.body["position"]) {
    let newPosition = await TourModel.countDocuments({
      deleted: false,
      status: "active"
    });
    newPosition += 1;
    req.body["position"] = newPosition;
  }

  req.body["linkImg"] = JSON.stringify(req.body["linkImg"]);

  const slug = slugify(`${req.body["title"]}-${Date.now()}`, {
    lower: true
  });

  //Tao tour va luu vao database
  const dataNewTour = {
    title: req.body["title"],
    price: parseInt(req.body["price"]),
    discount: parseInt(req.body["discount"]),
    stock: parseInt(req.body["stock"]),
    position: parseInt(req.body["position"]),
    status: req.body["status"],
    timeStart: req.body["timeStart"],
    images: req.body["linkImg"],
    code: "",
    slug: slug
  }

  const tour = await TourModel.create(dataNewTour);
  const idNewTour = tour._id;
  const code = generateTourCode(Number(idNewTour));
  await TourModel.findByIdAndUpdate(idNewTour, { code: code });

  //Cap nhat tour moi theo danh muc cha
  const listCategory = req.body["list-id"];
  for (const item of listCategory) {
    await ToursCategoryModel.create({
      tour_id: idNewTour,
      category_id: item
    });
  }

  res.send("ok");
}