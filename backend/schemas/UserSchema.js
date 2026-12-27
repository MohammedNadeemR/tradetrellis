const { Schema } = require("mongoose");
const passportLocalMongoose = require("passport-local-mongoose").default;

const UserSchema = new Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

UserSchema.plugin(passportLocalMongoose, {
  usernameField: "email",
  usernameLowerCase: true,
  usernameCaseInsensitive: true,
  limitAttempts: true,
  maxAttempts: 5,
  interval: 1000,
  maxInterval: 300000,
  iterations: 310000,
});

module.exports = { UserSchema };
