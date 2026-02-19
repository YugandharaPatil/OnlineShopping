const express = require('express')
const mongoose = require('mongoose');
const cors = require('cors')
const cookieParser = require('cookie-parser');
const bodyParser = require('body-parser')
require('dotenv').config()
const authRoutes = require('./src/user/user.route')
const productRoutes = require('./src/products/products.route');
const reviewRoutes = require('./src/reviews/reviews.route');
const orderRoutes = require('./src/orders/orders.route');

const app = express()
const port = process.env.PORT || 3000

app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}))
app.use(bodyParser.json({limit:'25mb'}));
app.use(bodyParser.urlencoded({extended:true}));

//Register the Router
app.use('/api/auth', authRoutes); 
app.use('/api/products', productRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/orders", orderRoutes);

main().then(()=>{
    console.log("Connected to mongoDB Y")
}).catch(err => console.log(err));

//yugandharapatil7429_db_user
//YOBq4t3gj1tdW5Yl

async function main() {
  await mongoose.connect(process.env.DB_URL);

  app.get('/', (req, res) => {
  res.send('Hello World! ')
})

}



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
