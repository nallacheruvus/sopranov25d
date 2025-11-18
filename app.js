/**
 * Reads a buffer and illustrates how to read a buffer
 * @author satish
 */
//#region 
function readBuffer() {
    var stra = '';
    // reading a buffer
    for (let i = 97; i < 123; i++) {
        stra += (String.fromCharCode(i));
    }
    console.clear();
    var bufd = new Buffer(26);
    bufd.write(stra, "utf-8");
    console.log(bufd.toString("ascii"));
    console.log(bufd.toJSON());
}
//#endregion

/**
 * Writes a string to a buffer
 * @author satish
 */
//#region 
function writeBuffer() {
    var bufc = new Buffer(26);
    var str = '';
    for (let i = 0; i < 26; i++) {
        str += (String.fromCharCode(i + 97));
    }
    bufc.write(str, 'utf-8');
    console.log(bufc.toString("utf-8"));
}
//#endregion

/**
 * Creates different types of buffers
 * @author satish
 */
//#region 
function creaBuffer() {
    var buf = new Buffer(10);
    var bufa = new Buffer([1, 2, 3, 4, 5]);
    var bufb = new Buffer("Test", "utf-8");
    console.log(buf);
    console.log(bufa);
    console.log(bufb);
}
//#endregion

/**
 * Combines multiple buffers into a single buffer
 * @author satish
 */
//#region 
function combineBuffer() {
    var bufa = new Buffer("test buffer one");
    var bufb = new Buffer("test buffer two");
    var bufd = new Buffer("test buffer three");
    var bufc = Buffer.concat([bufa, bufb, bufd]);
    console.log(bufc.toString("ascii"));
}
//#endregion

/**
 * Copies a buffer
 * @author satish
 */
//#region 
function copyBuffer() {
    var bufa = new Buffer("test buffer one");
    var bufb = new Buffer(15);
    bufa.copy(bufb);
    console.log(bufb.toString());
}
//#endregion

/**
 * Function to illustrate the slicing of buffers
 * @author Satish
 */
//#region 
function sliceBuffer(){
    var bufa = new Buffer("Satish Is Crazy About AI");
    var bufb = bufa.slice(0, 11);
    console.log(bufb.toString());
    console.log(bufb.length);
}
//#endregion

