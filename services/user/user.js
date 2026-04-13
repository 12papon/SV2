import User from "../../model/user.js";

export const userCreateService = async (user) => {
  const {
    name,
    email,
    photo,
    role,
    password,
    passwordConfirm,
    phone,
    address,
    isVerified,
    active,
  } = user;

  const organizeUser = {
    name: name,
    email: email,
    photo: photo,
    role: role,
    password: password,
    passwordConfirm: passwordConfirm,
    phone: phone,
    address: [address],
    isVerified: isVerified,
    active: active,
  };

  const newUser = new User(organizeUser);
  const createdUser = await newUser.save();
  return createdUser;
};
