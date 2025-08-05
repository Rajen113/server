import UserModel from "../models/user.model.js";

export const vendor = async (request, response, next) => {
  try {
    const userId = request.userId;

    const user = await UserModel.findById(userId);

    if (user.role !== "VENDOR" && user.role !== "ADMIN") {
      return response.status(403).json({
        message: "Permission denial",
        error: true,
        success: false,
      });
    }

    next();
  } catch (error) {
    return response.status(500).json({
      message: "Permission denial",
      error: true,
      success: false,
    });
  }
};
