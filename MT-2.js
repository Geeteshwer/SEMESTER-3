const express = require("express");
const { MongoClient } = require("mongodb");
const app = express();
app.use(express.json());
const client = new MongoClient("mongodb://127.0.0.1:27017");
function main() {
    client.connect();
    console.log("MongoDB Connected!");
    const db = client.db("studentDB");
    const students = db.collection("students");
    app.get("/", (req, res) => {
        res.send("MT 2 Lab Practical - MongoDB Server Running");
    });

    app.get("/insert",  (req, res) => {
        const result =  students.insertMany([
            { name: "Aman", age: 19, course: "CSE" },
            { name: "Rahul", age: 21, course: "CSE" },
            { name: "Priya", age: 22, course: "CSE" },
            { name: "Neha", age: 20, course: "MCA" },
            { name: "Karan", age: 23, course: "BCA" }
        ]);
        res.json(result);
    });
    app.get("/update", (req, res) => {
        const result = students.updateOne(
            { name: "Rahul" },
            { $set: { age: 22 } }
        );
        res.json(result);
    });
    app.get("/delete",  (req, res) => {
        const result =  students.deleteOne({
            name: "Karan"
        });
        res.json(result);
    });
    app.get("/students",  (req, res) => {
        const result =  students.find().toArray();
        res.json(result);
    });
    app.listen(3000, () => {
        console.log("Server running at http://localhost:3000");
    });
}
main();
