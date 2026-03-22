import mongoose from "mongoose";
import slugify from "slugify";

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  verificationToken: {
  type: String,
  default: "",
},

});

//Create Slug
userSchema.pre("save", function (next) {
  if (this.isModified("username")) {
    this.slug = slugify(this.username, { lower: true });
  }
  next();
});

export default mongoose.model("User", userSchema);



