var events = require("events");
var eventEmitter = new events.EventEmitter();

/**
 * Basic syntax of event emitter
 * @author Satish N
 */
function basEventEmitCode() {
    var listener1 = () => {
        console.log("Listener 1 executed");
    };
    var listener2 = () => {
        console.log("Listener 2 executed");
    };
    eventEmitter.addListener("conn", listener1);
    eventEmitter.addListener("conn", listener2);
    // eventEmitter.on("conn", listener1);
    // eventEmitter.on("conn", listener2);
    // eventEmitter.removeListener("conn", listener1);
    // eventEmitter.removeAllListeners("conn");
    eventEmitter.emit("conn");
}

