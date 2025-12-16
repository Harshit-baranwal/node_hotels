// // console.log("server file  is running");

// // const { userInfo } = require('os');

// // function add(a,b){
// //     return a+b
// // }
// // var c= add(5,7);
// // console.log(c);

// //   CALLBACK FUNCTIUON 
// // function callback(){
// //     console.log("callback is calling");
// // }
// // const add = function(a,b,callback){
// //     var res = a+b;
// //     console.log(res);
// //     callback();
// // }
// // add(56,45,()=>
// // console.log('add completed'))

// // FS AND OS FUNCTION 
// // fs =  require('fs');
// // os = require('os');

// // var user =os.userInfo();
// // console.log('user');
// // console.log(user.username);

// // fs.appendFile('greeting.text','hi'+user.username+ '\n',()=>{
// //     console.log('filoe is created')
// // })

// // console.log(os);
// // console.log(fs);


// // // IMPORTING  
// // const notes = require("./notes.js");


// // // LODASH LIBRARY 
// // var _ = require('lodash');
// //  var data  = ["personj",1,1,1,2,34,5,44,4,44,44,"personj"];
// //  var filter = _.uniq(data);
// //  console.log(filter);
// // console.log(notes);



// // const express = require("express");
// // const app = express();

// // app.get("/",function(req,res){
// //     res.send("welcime to / route")
// //     res.send("welcome tp tje seond time at / port")
// //     console.log("server is running at / port");
// // })

// // app.get("/idli",(req,res)=>{
// //     var customized_idli={
// //         name:"rava idli",
// //         size:"10 cm diametre",
// //         is_chutnrey:"true"
// //     }
// //      res.send(customized_idli)
// // })


// // app.listen(3000,()=>{
// //     console.log("server is running at port 3000");
// // });

// // //////// 


// const express = require('express');
// const app = express();
// const db  = require('./db');

// const Person =  require('./models/person');
// // const bodyParser = require('body-parser');

// // app.use(bodyParser.json());
// app.use(express.json());



// app.get('/',function (req,res){
//     res.send('welcome to my hotel how can i help you ')
// })


// // post route to add  person   94 to 107 data save 

// // app.post('/person',(req,res)=>{
// //     try {
// //         const data = req.body  // assumomg req body contain trhe person data

// //         // creaste a a new person document using mongoose model
// //         const newPerson = newPerson(data);

// //         // save the pesron to ddddatabase
// //         const response = newPerson.save();
// //         console.log('data saved');
// //         res.status(200).json(response);
        
// //     } catch (error) {
// //         console.log(err);
// //         res.status(500).json({error:'internal servser error'})
        
// //     }
// // })

// // app.listen(3000,()=>{
// //     console.log('listening at port 3000')
// // })



// app.post('/person',async (req, res) => {
//     try {
//         const data = req.body; // request body se data

//         // new document create
//         const newPerson = new Person(data);

//         // save to database
//         const response = await newPerson.save();

//         console.log('data saved');
//         res.status(201).json(response);

//     } catch (error) {
//         console.log(error);
//         res.status(500).json({ error: 'Internal server error' });
//     }
// });

// app.listen(3000, () => {
//     console.log('listening at port 3000');
// });


// // 8J37mPRkHXFibcbZ
// // hstbarnwal2231985_db_user
// // mongodb+srv://hstbarnwal2231985_db_user:8J37mPRkHXFibcbZ@cluster0.j6gwiwa.mongodb.net/



// ////////////////STARRTTTTTTTTTTTTTINGGGGGGGGGGGGGGGGGGG

// const express = require('express');
// const app = express();
// const db = require('./db');
// // const Person = require('./models/person');
// const MenuItem = require('./models/MenuItem');
// app.use(express.json());

// app.get('/', (req, res) => {
//   res.send('welcome to my hotel how can i help you');
// });

// // // MENUITEM K LIYE //////
// app.post('/menu',async (req,res)=>{
//     try {
//         const data = req.body();
//         const newMenuItem = MenuItem();
//         const response = await MenuItem.save();
//         console.log('data saved');
//         res.status(201).json(response);
        
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({error:"Internal Server Error"});
        
//     }
// })
// // GET method to fetch menu items
// app.get('/menu', async (req, res) => {
//   try {
//     const data = await MenuItem.find();

//     console.log('menu items fetched');
//     res.status(200).json(data);   

//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// });

// // routes
// const personRoutes = require('./routes/personRoutes');
// const menuRoutes = require('./routes/menuRoutes');

// app.use('/person', personRoutes);
// app.use('/menu', menuRoutes);



// app.listen(3000, () => {
//   console.log({error:'listening at port 3000'});
// });

// Initial Node.js server for hotel management

const express = require('express');
const app = express();
const db = require('./db');

app.use(express.json());

app.get('/', (req, res) => {
  res.send('welcome to my hotel how can i help you');
});

// IMPORT THE FILE
const personRoutes = require('./routes/personRoutes');
const menuRoutes = require('./routes/menuitemRoutes'); // OR menuRoutes.js if renamed

// USE TRHE ROUTERS

app.use('/person', personRoutes);
app.use('/menu', menuRoutes);

app.listen(3000, () => {
  console.log('Server running on port 3000');
});

// thisis aa comment 