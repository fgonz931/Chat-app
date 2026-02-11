import express from 'express';
import http from 'http';
import { engine } from 'express-handlebars';
import viewsRouter from './routes/views.router.js';
import { Server } from 'socket.io';

const app = express();
const server = http.createServer(app);

app.use(express.static('public'));
//INPUT OUTPUT
const io = new Server(server);


//handlebars config
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

//endpoints
app.use('/', viewsRouter);

//Persistencia en memoria de los chats.
const messages = [];

//websocket desde el servidor
io.on('connection', (socket) => {
    console.log('Nuevo cliente conectado', socket.id);
    //emitimos los mensajes al usuario que se conecto
    socket.emit('message history', messages);

    //escuchamos el evento desde el cliente
    socket.on('new message', (dataMessage) => {
        messages.push(dataMessage);

        //Transmitimos el mensaje a todos los clientes conectados, incluido el que lo envió
        io.emit('broadcast new message', dataMessage);
    });
});

server.listen(8080, () => {
    console.log('Servidor iniciado correctamente');
});