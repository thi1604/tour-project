import { Request, Response } from "express";
import { generateOrderCode } from "../../helpers/generate.helper";
import { sendEmail } from "../../helpers/sendEmail.helper";
import OrderItemModel from "../../models/order-item.model";
import OrderModel from "../../models/order.model";
import TourModel from "../../models/tour.model";

export const orderPost = async (req: Request, res: Response) => {
  const { fullName, phone, email } = req.body["infor"];
  const listTourInCart = req.body["cart"];

  if (fullName == "" || phone == "" || email == "" || listTourInCart.length < 1) {
    res.json({
      code: 400
    })
  } else {
    // Update order table
    const dataOrder = {
      fullName: fullName,
      phone: phone,
      email: email,
      note: req.body.note,
      status: "initial",
      code: ""
    }
    const record = await OrderModel.create(dataOrder);
    // updated code in record
    const code = generateOrderCode(Number(record._id));
    await OrderModel.findByIdAndUpdate(record._id, { code: code });
    // Update order-item table
    for (const item of listTourInCart) {
      try {
        const tour = await TourModel.findOne({
          _id: item["tourId"]
        });
        if (tour) {
          const dataOrderItem = {
            tourId: tour._id,
            orderId: record._id,
            quantity: item["quantity"],
            price: tour["price"],
            discount: tour["discount"],
            timeStart: tour["timeStart"]
          }
          try {
            await OrderItemModel.create(dataOrderItem);
          } catch (error) {
            console.log(error);
          }
        }
      } catch (error) {
        continue;
      }
    }
    res.json({
      code: 200,
      codeOrderId: code
    });
  }
}

export const orderSuccess = async (req: Request, res: Response) => {
  const code = req.params.codeOrder;
  const order = await OrderModel.findOne({
    code: code
  }, { _id: 1, email: 1, code: 1, fullName: 1 }).lean();

  const listTourInOrder = await OrderItemModel.find({
    orderId: order._id
  }).lean();
  let totalPrice = 0;
  for (const item of listTourInOrder) {
    const record = await TourModel.findOne({
      _id: item["tourId"],
      deleted: false,
      status: "active"
    }, { images: 1, title: 1 }).lean();
    item["priceSpecial"] = (1 - (item["discount"] || 0) / 100) * (item["price"] || 0);
    item["total"] = item["priceSpecial"] * item["quantity"];
    totalPrice += item["total"];
    let listImg;
    try {
      listImg = JSON.parse(record["images"]);
    } catch {
      listImg = [record["images"]];
    }
    item["image"] = listImg[0];
    item["title"] = record["title"];
  }

  const dataOrder = {
    inforUser: order,
    listTour: listTourInOrder,
    totalPrice: totalPrice
  }

  sendEmail(order["email"], `Thông báo xác nhận đơn hàng #${order["_id"]}`,
    `<b>Cám ơn bạn đã đặt tour của chúng tôi!</b><br>
    Xin chào ${order["fullName"]}!, Chúng tôi đã nhận được đơn đặt tour của bạn và đã sẵn sàng sắp xếp thời gian. Chúng tôi sẽ thông báo tới bạn thời gian sớm nhất.
    <br>Chúc một ngày tốt lành! ^^ 
    `);

  res.render("client/pages/order/success.pug", {
    pageTitle: "Trang thông tin đơn hàng",
    dataOrder: dataOrder
  });
}