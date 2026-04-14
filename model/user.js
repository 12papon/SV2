import mongoose from "mongoose";
import validator from "validator";

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxLength: [50, "Do not maxLength 50 character"],
      validate: {
        validator: (value) =>
          validator.isAlpha(value, "en-US", { ignore: " " }),
        message: "must be an english charecter",
      },
    },
    email: {
      type: String,
      required: [true, "email must include"],
      trim: true,
      unique: true,
      lowercase: true,
      validate: [validator.isEmail, "Enter correct email formate"],
    },
    photo: {
      type: String,
      default: "user.jpj",
    },
    role: {
      type: String,
      enum: ["user", "admin", "editor", "message", "customar"],
      default: "customar",
    },
    password: {
      type: String,
      required: [true, "Password must entered"],
      minLength: [8, "must be 8 cherecter"],
      select: false,
    },
    passwordConfirm: {
      type: String,
      required: [true, "Ensure usre password"],
      validate: {
        validator: function (el) {
          return el === this.password;
        },
        message: "Not match second password",
      },
    },
    phone: {
      type: String,
      required: [true, "Phone number must Enter"],
      validate: {
        validator: (value) => validator.isMobilePhone(value, "bn-BD"),
        message: "Currect Banglades phone Number enter",
      },
    },
    address: [
      {
        street: String,
        city: String,
        state: String,
        zipCode: String,
        country: { type: String, default: "Bangladesh" },
      },
    ],
    isVerified: {
      type: Boolean,
      default: false,
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
    active: {
      type: Boolean,
      default: true,
      select: false,
    },
  },
  { timestamps: true },
);
// UserSchema.pre(/^find/, async function () {
//   this.find({ active: { $ne: false } });
// });
UserSchema.statics.findId = function (id) {
  return this.findById(id);
};

UserSchema.query.byActive = function () {
  return this.where("active").equals(true).select("+active");
};

const User = mongoose.model("User", UserSchema);

export default User;
