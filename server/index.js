
const express=require('express');
const cors=require('cors');
const {MongoClient}=require('mongodb');

const app=express();
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    methods:["POST", "GET"],
    credentials: true
}));

app.use(express.urlencoded({ extended: true }));

const url="mongodb://localhost:27017";
const client=new MongoClient(url);

const dbName="Mathkviz";

async function main(){

await client.connect();
console.log("Connected succesfully to mongodb.");
const db=client.db(dbName);

app.listen(6001, ()=>{
    console.log("App running at port 6001.")
})

const collection= db.collection('mathkviz');

app.get('/', async (req, res)=>{
    const result= await collection.find().toArray();
    res.json({message:result})
})


}


main();
