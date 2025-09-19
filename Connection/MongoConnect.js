const MongoClient = require('mongodb').MongoClient

MongoClient.connect('mongodb://localhost:27017')
  .then(client => {
    console.log("Connected to MongoDB");

    const db = client.db('test'); // select 'test' database
    return db.collection('students').find().toArray();
  })
  .then(students => {
    console.log(students); // logs the array of students
  })
  .catch(err => {
    console.error(err);
  });



// const { MongoClient } = require("mongodb");

// async function main() {
//   const uri = "mongodb://localhost:27017";
//   const client = new MongoClient(uri);

//   try {
//     await client.connect();
//     console.log("Connected to MongoDB");
    
//     const db = client.db("myDatabase");
//     const collection = db.collection("myCollection");
    
//     const docs = await collection.find().toArray();
//     console.log(docs);
//   } finally {
//     await client.close();
//   }
// }

// main().catch(console.error);



// const mongoose = require('mongoose');

// mongoose.connect("mongodb://localhost:27017/test").then(() => {
//     console.log("Connection successful");
    
// }).catch((error) => {
//     console.log('\nError connecting with MongoDB');
//