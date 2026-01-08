import { v4 } from "uuid";
import { WebSocket, WebSocketServer } from "ws";

interface WebSocketWithId extends WebSocket {
    id: string;
    username:string;
}

const wss = new WebSocketServer({port: 9000});

wss.on("connection" , (socket: WebSocketWithId) => {
    socket.id = v4();
    socket.on("message", (data) => {
        const jsonData = JSON.parse(data.toString());
        if (jsonData.username) {
            socket.username = jsonData.username;
            wss.clients.forEach((client) => {
                //@ts-ignore
                client.id === socket.id ? client.send(`You have joined the server.`) : client.send(`${jsonData.username} has joined the server`);
            })
        } else {
            wss.clients.forEach(client => {
                //@ts-ignore
                socket.id === client.id ? client.send(`You: ${jsonData.message}`) : client.send(`${socket.username}:${jsonData.message}`);
            })
        }
            
    })
})

wss.on("listening", () => {
    console.log("Web Socket server listening on port 9000");
}) 


//I click on connect, what happens next? Websocket connection is established with the server -> that socket which connects gets a UUID and gets pushed to the connections array -> Username is sent from the client to the server
//Server reads the username and sends back a resposne to every client that is connected that this username has now joined the server. 