//websockets desde el cliente

//iniciamos la conexion desde nuestro cliente.
const socket = io();

socket.on('welcome', (data) => {
    console.log('Mensaje recibido desde el servidor:', data);
});

//formulario

const formChat = document.getElementById('formChat');
const inputChat = document.getElementById('inputChat');
const inputUsername = document.getElementById('inputUsername');

formChat.addEventListener('submit', (event) => {
    event.preventDefault();

    const username = inputUsername.value;
    const message = inputChat.value;
    socket.emit('new message', { message, username });
    inputChat.value = '';
});

//Capturamos los mensajes nuevos desde el servidor

socket.on('broadcast new message', (dataMessage) => {
    //Capturamos chatBox
    const chatBox = document.getElementById('chatBox');
    //insertamos el mensaje en el HTML
    chatBox.innerHTML += `<p> ${dataMessage.username} - ${dataMessage.message} </p>`;

});

//Capturamos el historial de mensajes desde el servidor

socket.on('message history', (messages) => {
    const chatBox = document.getElementById('chatBox');
    messages.forEach((dataMessage) => {
        chatBox.innerHTML += `<p> ${dataMessage.username} - ${dataMessage.message} </p>`;
    });
});