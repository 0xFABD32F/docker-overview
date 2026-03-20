const EventEmitter = require('events');

module.exports = {
  isReady: false,
  events: new EventEmitter()
};
