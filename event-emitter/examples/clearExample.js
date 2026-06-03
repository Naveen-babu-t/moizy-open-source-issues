const EventEmitter = require('../EventEmitter');

const emitter = new EventEmitter();

emitter.on('notification', () => {
  console.log('Notification received');
});

console.log(emitter.listeners('notification').length);

emitter.clear('notification');

console.log(emitter.listeners('notification').length);