import { Request, Response } from "express";
import TourModel from "../../models/tour.model";
import ToursCategoryModel from "../../models/tours-category.model";
import CategoryModel from "../../models/category.model";
import { console } from "inspector";

export const index = async (req: Request, res: Response) => {
  const slug = req.params.slugTour;

  // Find the category by slug
  const category = await CategoryModel.findOne({
    slug: slug,
    deleted: false,
    status: "active"
  }).lean();
  if (!category) {
    return res.render("client/pages/tour/index.pug", {
      pageTitle: `Danh sách tours theo danh mục`,
      tours: []
    });
  }

  // Find all tour-category relations for this category
  const tourCategoryLinks = await ToursCategoryModel.find({
    category_id: category._id
  }).lean();
  const tourIds = tourCategoryLinks.map(link => link.tour_id);

  // Find all tours for these IDs
  const tours = await TourModel.find({
    _id: { $in: tourIds },
    deleted: false,
    status: "active"
  }).lean();

  console.log(tours);

  for (const item of tours) {
    if (item["images"]) {
      let listImage;
      try {
        listImage = JSON.parse(item["images"]);
      } catch {
        listImage = [item["images"]];
      }
      if (Array.isArray(listImage) && listImage.length > 0) {
        item["image"] = listImage[0];
      }
    }
    item["price_special"] = Math.round((item["price"] || 0) * (1 - (item["discount"] || 0) / 100));
  }

  res.render("client/pages/tour/index.pug", {
    pageTitle: `Danh sách tours theo danh mục`,
    tours: tours
  });
};

export const detail = async (req: Request, res: Response) => {
  const slugItem = req.params.slugItem;
  const thisTour = await TourModel.findOne({
    slug: slugItem,
    deleted: false,
    status: "active"
  }).lean();
  if (!thisTour) {
    return res.render("client/pages/tour/detail.pug", {
      pageTitle: "Chi tiết tour",
      itemTour: null
    });
  }
  if (thisTour["images"]) {
    try {
      thisTour["images"] = JSON.parse(thisTour["images"]);
    } catch {
      // thisTour["images"] = [thisTour["images"]];
    }
  }
  res.render("client/pages/tour/detail.pug", {
    pageTitle: "Chi tiết tour",
    itemTour: thisTour
  });
};