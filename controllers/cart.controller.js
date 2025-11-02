import mongoose from "mongoose";
import Cart from "../models/cart.model.js";
import Product from "../models/product.model.js";
import normalizeCart from "../utils/normalizeCart.js";

// Add to Cart
export const addToCart = async (req, res) => {
  try {
    const userId = req.user._id;
    const { productId, quantity = 1 } = req.body;

  /*   console.log(" Add to Cart - Received:", { productId, quantity }); */

    if (!productId) {
      return res.status(400).json({ 
        success: false, 
        message: "Product ID is required" 
      });
    }

    
    let cleanProductId;

    if (typeof productId === 'string') {
      
      cleanProductId = productId;
    } else if (productId && typeof productId === 'object') {
      
      cleanProductId = productId._id || productId.id || productId.productId;
    } else {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid product ID format" 
      });
    }

    
    if (typeof cleanProductId === 'string') {
      cleanProductId = cleanProductId.replace(/^"|"$/g, '').trim();
    }

    /* console.log(" Cleaned Product ID:", cleanProductId);
 */
    
    if (!mongoose.Types.ObjectId.isValid(cleanProductId)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid product ID format" 
      });
    }

    // Find the product
    const product = await Product.findById(cleanProductId);
    if (!product) {
      return res.status(404).json({ 
        success: false, 
        message: "Product not found" 
      });
    }

    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({ 
        success: false, 
        message: `Only ${product.stock} items available in stock` 
      });
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: userId });
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    }

    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === cleanProductId
    );

    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += quantity;
      
      // Remove if quantity becomes 0 or less
      if (cart.items[existingItemIndex].quantity < 1) {
        cart.items.splice(existingItemIndex, 1);
      }
    } else {
      // Add new item to cart
      cart.items.push({
        product: cleanProductId,
        name: product.name,
        price: product.price,
        image: product.photos?.[0] || "",
        quantity: Math.max(1, quantity), 
      });
    }

    await cart.save();
    
    return res.status(200).json({ 
      success: true, 
      cart: normalizeCart(cart),
      message: "Item added to cart successfully"
    });

  } catch (error) {
    console.error(" Add to cart error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Internal server error",
      error: error.message 
    });
  }
};

// Get User Cart
export const getUserCart = async (req, res) => {
  try {
    const userId = req.user._id;
    
    let cart = await Cart.findOne({ user: userId }).populate(
      "items.product",
      "name photos price description stock"
    );

    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
      await cart.save();
    }

    return res.status(200).json({ 
      success: true, 
      cart: normalizeCart(cart) 
    });
    
  } catch (error) {
    console.error(" Get cart error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const userId = req.user._id;
    let { productId } = req.params;

    /* console.log(" Remove from Cart - Received:", productId); */

    if (!productId) {
      return res.status(400).json({ 
        success: false, 
        message: "Product ID is required" 
      });
    }

    // Clean productId
    let cleanProductId;

    if (typeof productId === 'string') {
      cleanProductId = productId.replace(/^"|"$/g, '').trim();
    } else if (productId && typeof productId === 'object') {
      cleanProductId = productId._id || productId.id || productId.productId;
    } else {
      cleanProductId = String(productId);
    }

    // Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(cleanProductId)) {
      return res.status(400).json({ 
        success: false, 
        message: "Invalid product ID format" 
      });
    }

    const cart = await Cart.findOne({ user: userId });
    if (!cart) {
      return res.status(404).json({ 
        success: false, 
        message: "Cart not found" 
      });
    }

    // Remove the item
    const initialLength = cart.items.length;
    cart.items = cart.items.filter(
      item => item.product.toString() !== cleanProductId
    );

    if (cart.items.length === initialLength) {
      return res.status(404).json({ 
        success: false, 
        message: "Item not found in cart" 
      });
    }

    await cart.save();
    
    return res.status(200).json({ 
      success: true, 
      cart: normalizeCart(cart),
      message: "Item removed from cart"
    });

  } catch (error) {
    console.error("Remove from cart error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
};

// Clear entire cart
export const clearAllCart = async (req, res) => {
  try {
    const userId = req.user._id;
    
    let cart = await Cart.findOne({ user: userId });
    
    if (!cart) {
      cart = new Cart({ user: userId, items: [] });
    } else {
      cart.items = [];
    }

    await cart.save();
    
    return res.status(200).json({ 
      success: true, 
      cart: normalizeCart(cart),
      message: "Cart cleared successfully"
    });

  } catch (error) {
    console.error("Clear cart error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Internal server error" 
    });
  }
};