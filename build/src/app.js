var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
import { createServer } from "node:http";
import { addUser, getAllUsers } from "./src/model/users.js";
import { parsBody } from "./tools.js";
const myServer = createServer((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { url, method } = req;
    //(/api/usersGET
    switch (url + method) {
        case "/api/users" + "GET": {
            const users = getAllUsers();
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(users));
            break;
        }
        case "/api/users" + "POST": {
            const body = yield parsBody(req);
            //must be validation
            const result = addUser(body);
            if (result) {
                res.writeHead(201, { "Content-Type": "text/plain" });
                res.end("User successfully added");
            }
            else {
                res.writeHead(409, { "Content-Type": "text/plain" });
                res.end("User already exists");
            }
            break;
        }
        default: {
            res.writeHead(404, { "Content-Type": "text/plain" });
            res.end("Not found");
        }
    }
}));
myServer.listen(3055, () => {
    console.log("Server runs at http://localhost:3055");
});
