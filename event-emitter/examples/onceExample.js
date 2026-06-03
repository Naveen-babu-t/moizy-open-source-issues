const EventEmitter = require('../EventEmitter');

const emitter = new EventEmitter();

emitter.once('welcome', (name) => {
  console.log(`Welcome ${name}`);
});

emitter.emit('welcome', 'Naveen');
emitter.emit('welcome', 'Naveen');