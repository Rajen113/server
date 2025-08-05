import UserModel from "../models/user.model.js"
import jwt from "jsonwebtoken"

const generatedRefreshToken = async (userid) => {
  const token = await jwt.sign(
    { id: userid },
    process.env.SECRET_KEY_REFRESH_TOKEN,
    { expiresIn: "7d" }
  )
  const updateRefreshTokenUser = await UserModel.updateOne(
    { _id: userid },
    { refresh_token: token }
  )
  return token
}

export default generatedRefreshToken
