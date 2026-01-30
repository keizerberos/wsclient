require('dotenv').config();
const { devices } = require("./devices.js");
const { WSClientManager } = require("./ws.client.manager.js");
const wsClientManager = new WSClientManager({host:'127.0.0.1',port:7400});
wsClientManager.on('COM',(socket, uuid, data)=>{	
	socket.emit("devices.all", uuid,devices);	
})
wsClientManager.start();