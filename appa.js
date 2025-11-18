//create buffers modern way

/**
 * Creates different types of buffers
 * @author Satish N
 */
//#region 
function creaBufferMod() {
    let buf1 = new Buffer.alloc(5);
    console.log(buf1);
    let buf2 = new Buffer.alloc(6, "Satish");
    console.log(buf2);
}
//#endregion

/**
 * Copies a buffer
 * @author Satish N
 */
//#region 
function copyBuffer() {
    let buf3 = new Buffer.alloc(6, "Satish");
    let buf4 = new Buffer.alloc(6, "abcdef");
    console.log(buf4.toString());
    buf3.copy(buf4);
    console.log(buf4.toString());
    console.log(buf4.length);
}
//#endregion

/**
 * Function illustrating the misc. features of buffers
 * @author Satish N
 */
//#region 
function miscBuffers() {
    let myBuff = Buffer.from("Hello from satish", "utf-8");
    console.log(myBuff.toJSON());
    let aBuf = new Buffer.alloc(6, "satish");
    console.log(aBuf.toString("utf-8"));
    console.log(aBuf.toJSON());
    const bBuf = new Buffer.allocUnsafe(10); //faster but not safe
    bBuf.write("Hai");
    console.log(bBuf.toString());
    const cBuf = new Buffer.alloc(25);
    cBuf.write("Satish here how are you", "utf-8");
    console.log(cBuf.toString("utf-8"));
}
//#endregion

