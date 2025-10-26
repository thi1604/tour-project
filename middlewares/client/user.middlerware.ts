import UserModel from "../../models/user.model";
import { Request, Response, NextFunction } from "express";

export async function setUserToLocals(req: Request, res: Response, next: NextFunction) {
  // Chỉ lấy tokenUser từ cookie
  // @ts-ignore: cookie-parser sẽ thêm thuộc tính cookies vào req
  const token = req.cookies?.tokenUser;
  if (token) {
    try {
      const user = await UserModel.findOne({
        tokenUser: token
      }).lean();
      res.locals.user = user || null;
    } catch (error) {
      res.locals.user = null;
    }
  } else {
    res.locals.user = null;
  }
  next();
}