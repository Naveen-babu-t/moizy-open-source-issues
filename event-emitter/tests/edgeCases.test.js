const EventEmitter = require('../EventEmitter');

const emitter = new EventEmitter();

const fakeListener = () => {
  console.log('Fake listener');
};

emitter.emit('unknown-event');

emitter.off('missing-event', fakeListener);

emitter.on('login', () => {
  console.log('Login listener');
});

emitter.off('login', fakeListener);

console.log(emitter.listeners('login').length);

try {
  emitter.on('invalid', 'not a function');
} catch (error) {
  console.log(error.message);
}

try {
  emitter.once('invalidOnce', null);
} catch (error) {
  console.log(error.message);
}

emitter.clear();

console.log(emitter.listeners('login').length);