import CatchAsync from "../../utils/catchasync/catchAsync.js";
import {
  userCreateService,
  userGetService,
  userUpdateService,
} from "../../services/user/user.js";
import ApiResponse from "../../utils/responseHandler/responsHandler.js";

export const createUser = CatchAsync(async (req, res) => {
  const body = req.body;
  const newUser = await userCreateService(body);

  res.status(201).json(new ApiResponse(201, "User create success", newUser));
});

export const getUser = CatchAsync(async (req, res) => {
  const { id } = req.params;
  const user = await userGetService(id);
  res.status(200).json(new ApiResponse(200, "User getSuccess", user));
});

export const userUpdate = CatchAsync(async (req, res) => {
  const { id } = req.params;
  const updateData = req.body;
  const updatedGetDoc = await userUpdateService(id, updateData);

  res
    .status(200)
    .json(new ApiResponse(200, "User successfully update", updatedGetDoc));
});
