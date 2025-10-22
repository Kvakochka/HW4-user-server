
import {createServer} from "node:http";
import {addUser, getAllUsers, getUser, removeUser, updateUser, User} from "./src/model/users.ts";
import {parsBody} from "./tools.js";




const myServer = createServer(async (req, res) => {
    const {url, method} = req;
    switch (true) {
        // === GET ALL USERS ===
        case url === "/api/users" && method === "GET": {
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(getAllUsers()));
            break;
        }

        // === ADD USER ===
        case url === "/api/users" && method === "POST": {
            const body: User = await parsBody(req);
            const added = addUser(body);
            if (added) {
                res.writeHead(201, { "Content-Type": "text/plain" });
                res.end("User was added");
            } else {
                res.writeHead(409, { "Content-Type": "text/plain" });
                res.end("User already exists");
            }
            break;
        }

        // === GET USER BY ID ===
        case url?.startsWith("/api/users/") && method === "GET": {
            const id = Number(url.split("/").pop());
            const user = getUser(id);
            if (user) {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(user));
            } else {
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("User not found");
            }
            break;
        }

        // === UPDATE USER ===
        case url?.startsWith("/api/users/") && method === "PUT": {
            const id = Number(url.split("/").pop());
            const body = await parsBody(req);
            const updated = updateUser(id, body.newName);
            if (updated) {
                res.writeHead(200, { "Content-Type": "text/plain" });
                res.end("User updated successfully");
            } else {
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("User not found");
            }
            break;
        }

        // === REMOVE USER ===
        case url?.startsWith("/api/users/") && method === "DELETE": {
            const id = Number(url.split("/").pop());
            const removed = removeUser(id);
            if (removed) {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(removed));
            } else {
                res.writeHead(404, { "Content-Type": "text/plain" });
                res.end("User not found");
            }
            break;
        }

        // === DEFAULT ===
        default: {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Not found");
            break;
        }
    }
});


myServer.listen(3055, () => {
    console.log("Server runs at http://localhost:3055")
})