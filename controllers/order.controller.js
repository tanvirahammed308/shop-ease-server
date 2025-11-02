


import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

//create a new order && user

export const createOrder=async(req,res)=>{

    try{

        const userId=req.user._id;

        const {items,address,paymentMethod}=req.body;

        if(!items || items.length === 0){

            return res.status(404).json({
                success:false,
                message:'Cart is empty'
            })
        }
const orderItems=[];
let totalPrice=0;

for(const item of items){

    const product=await Product.findById(item.productId)
    if(!product) return res.status(404).json({
        success:false,
        message:'Product not found'
    })

    orderItems.push({
        product:product._id,
        name:product.name,
        price:product.price,
        quantity:product.quantity,
    }),
    totalPrice+=product.price * product.quantity
}

const order= new Order({
    user:userId,
    items:orderItems,
    totalPrice,
    shippingPrice:50,
    address,
    paymentMethod



})

await order.save()

return res.status(201).json({
    success:true,
    message:''
})



    }catch(error){

        return res.status(500).json({
            success:false,
            message:'Internal server error'
        })
    }
}

//get all orders (admin only)

export const getAllOrders=async(req,res)=>{

    try{

        const {startDate,endDate}=req.query;

        let filter={};
        if(startDate && endDate){

            filter.createAt={$gte: new Date(startDate),$lte:new Date(endDate)}
        }

        const orders=await Order.find(filter).populate('user','name email').populate('items.product','name');

        return res.status(200).json({
            success:true,
            orders
        })

    }catch(error){

        return res.status(500).json({
            success:false,
            message:'Internal sever error'
        })
    }
}

//get single order

export const getOrderById=async(req,res)=>{

    try{

        const {id}=req.params;

        const order= await Order.findById(id).populate('user','name email').populate('items.product','name');

        if(!order) return res.status(404).json({
            success:false,
            message:'Order not found'
        })

        return res.status(200).json({
            success:false,
            order
        })

    }catch(error){
        return res.status(500).json({
            success:false,
            message:'Internal server error'
        })
    }
}

// Update order status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const {id}=req.params
    const order = await Order.findById(id);

    if (!order) return res.status(404).json({ message: "Order not found" });

    if (!["pending", "processing", "completed", "cancelled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    order.status = status;
    await order.save();

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ 
        success:false,
        message:'Internal server error'
     });
  }
};