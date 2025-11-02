import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
    },
    items:[
        {
            product:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'Product',
                required: true,
            },
            name: String,
            price: Number,
            quantity: Number,
        }
    ],
totalPrice:{
    type: Number,
    required: true,

},
shippingPrice:{
    type: Number,
    default:50,
},
status:{
    type: String,
    enum:["pending", "processing", "completed", "cancelled"],
    default: "pending",
},
paymentMethod:{
    type: String,
    default:'COD',
},
address:{
    type: String,
    required: true
}

 },{
    timestamps: true
 });
const Order = mongoose.model('Order', orderSchema);

export default Order;