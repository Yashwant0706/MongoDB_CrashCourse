use ('ecommerce');

//db.products.find();

db.products.find({ price: { $gt: 1000 } }); // Find products with price greater than 1000