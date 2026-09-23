const EventEmitter = require("events");

const Student = new EventEmitter();

Student.on("login", (name) => {
    console.log(`Login: ${name} logged in successfully.`);
});

Student.on("assignment", (title) => {
    console.log(`Assignment: "${title}" submitted successfully.`);
});

Student.on("logout", (name) => {
    console.log(`Logout: ${name} logged out successfully.`);
});
 
Student.emit("login", "Geeteshwer");
Student.emit("assignment", "Node.js Assignment");
Student.emit("logout", "Geeteshwer");
