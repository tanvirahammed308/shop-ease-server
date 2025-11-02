const normalizeCart = (cartDoc) => {
    if (!cartDoc) return { items: [] };

    const cart = cartDoc.toObject();
    
    
    /* console.log(" Raw cart items:", cart.items); */

    return {
        _id: cart._id?.toString(),
        user: cart.user?.toString(),
        items: cart.items.map((item) => {
           
            let productId;
            
            if (item.product && typeof item.product === 'object') {
               
                productId = item.product._id?.toString();
            } else if (item.product && typeof item.product === 'string') {
               
                productId = item.product;
            } else if (item.productId === '[object Object]') {
              
                console.warn(" Corrupted productId found:", item);
                productId = ''; 
            } else {
               
                productId = item.product?.toString() || item.productId;
            }

            return {
                productId: productId,
                name: item.name,
                price: item.price,
                image: item.image,
                quantity: item.quantity,
            }
        })
    };
};

export default normalizeCart;