import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
    {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    photos: [
      {
        type: String, 
      },
    ],

    description: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    discount: {
      type: Number,
      default: 0, 
    },

    inStock: {
      type: Boolean,
      default: true, 
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },

    categories: [
      {
        type: String, 
      },
    ],
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

export default Product;