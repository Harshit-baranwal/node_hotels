// const mongoose = require('mongoose');


// // 8J37mPRkHXFibcbZ
// // hstbarnwal2231985_db_user
// // mongodb+srv://hstbarnwal2231985_db_user:8J37mPRkHXFibcbZ@cluster0.j6gwiwa.mongodb.net/

const mongoose = require('mongoose');

// 🔹 Replace <username>, <password>, <cluster>, <dbname>
const mongoURL =
  'mongodb+srv://hstbarnwal2231985_db_user:8J37mPRkHXFibcbZ@cluster0.j6gwiwa.mongodb.net/';

mongoose
  .connect(mongoURL)
  .then(() => {
    console.log('✅ MongoDB Atlas connected');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

module.exports = mongoose;
