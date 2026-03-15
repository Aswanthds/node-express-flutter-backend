// events.js
const EventEmitter = require('events');
class MyBus extends EventEmitter {}
const bus = new MyBus();

bus.on('message', (msg) => console.log('Received message:', msg));
bus.emit('message', { from: 'system', text: 'Hello Aswanth' });