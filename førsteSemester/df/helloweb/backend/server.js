import express from "express";

const port = 3000;
const server = express();
server.use(express.static("frontend"));
server.use(onEachRequest);
server.get("/api/greeting", onGetGreeting);
server.get("/api/timestamp", onGetTimestamp);
server.get("/api/now", onGetNow);
server.get("/api/staff/:id", onGetStaffById);
server.listen(port, onServerReady);

function onGetGreeting(request, response) {
  response.json("hello, web world!");
}

function onGetTimestamp(request, response) {
  response.json("timestamp", new Date());
}

function onGetNow(request, response) {
  response.json({ now: Date.now() });
}

function onServerReady() {
  console.log("Webserver running on port", port);
}

function onEachRequest(request, response, next) {
  console.log(new Date(), request.method, request.url);
  next();
}

const staff = [
  { name: "Alice", age: 19, role: "programmer", dept: "IT" },
  { name: "Bob", age: 22, role: "tester", dept: "IT" },
  { name: "Mikkel", age: 25, role: "boss", dept: "IT" },
];

function onGetStaffById(request, response) {
  const id = parseInt(request.params.id);
  const format = request.query.format;
  if (0 <= id && id < staff.length) {
    const staffMember = staff[id];
    if (format === "dict" || format === undefined) {
      response.json(staffMember);
    } else if (format === "string") {
      response.json(
        `${staffMember.name} is a ${staffMember.age}-year-old ${staffMember.role} in ${staffMember.dept}`,
      );
    } else {
      response.sendStatus(400);
    }
  } else {
    response.sendStatus(404);
  }
}
