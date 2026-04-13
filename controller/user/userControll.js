import CatchAsync from "../../utils/catchasync/catchAsync.js";
import { userCreateService } from "../../services/user/user.js";
import ApiResponse from "../../utils/responseHandler/responsHandler.js";

export const createUser = CatchAsync(async (req, res) => {
  const body = req.body;
  const newUser = await userCreateService(body);
 

  res.status(201).json(new ApiResponse(201, "User create success", newUser));
});
