const mongoose = require("mongoose");

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

<<<<<<< HEAD
  console.log("MONGO_DB_URL", process.env.MONGO_DB_URL);
=======
>>>>>>> f326b6b9158bbac493e512123fab0d0cef5b929c
  cached.conn = await mongoose.connect(process.env.MONGO_DB_URL);

  console.log("MongoDB connected");

  return cached.conn;
}

<<<<<<< HEAD
module.exports = connectDB;
=======
module.exports = connectDB;
>>>>>>> f326b6b9158bbac493e512123fab0d0cef5b929c
