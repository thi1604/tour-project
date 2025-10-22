import { Request, Response } from "express"
import TourModel from "../../models/tour.model";

export const index = async (req: Request, res: Response) => {
  res.render("client/pages/cart/index.pug", {
    pageTitle: "Trang giỏ hàng"
  });
}

export const listCartJson = async (req: Request, res: Response) => {
  if (req.body) {
    let dataListTour = req.body;
    let totalCart = 0;
    for (const item of dataListTour) {
      const record = await TourModel.findOne({
        _id: item.tourId,
        deleted: false,
        status: "active"
      }).lean();
      if (!record) continue;
      record["priceSpecial"] = (1 - (record["discount"] || 0) / 100) * (record["price"] || 0);
      item["total"] = record["priceSpecial"] * item["quantity"];
      totalCart += item["total"];
      let listImg;
      try {
        listImg = JSON.parse(record["images"]);
      } catch {
        listImg = [record["images"]];
      }
      item["image"] = listImg[0];
      item["price"] = record["price"];
      item["title"] = record["title"];
      item["slug"] = record["slug"];
    }
    res.json({
      code: 200,
      listTours: dataListTour,
      totalCart: totalCart
    });
  }
  else {
    res.json({
      code: 400
    })
  }
}
