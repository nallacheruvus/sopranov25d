// console.log("hello there");
//blocking mode 
var fs = require("fs");

readflAsync();
/**
 * reads a file in synchronous mode
 * @summary not recommended for daily use
 * @author Satish N
 */
//#region 
function readflSync() {
    var data = fs.readFileSync("C:\\delhiofficefiles\\outputemp.csv");
    console.log(data.toString("utf-8"));
    console.log("File reading completed");
}
//#endregion

//#region 
function readflAsync() {
    fs.readFile("C:\\delhiofficefiles\\outputemp.csv", (e, d) => {
        if (e) return console.log(e.stack);
        console.log(d.toString("utf-8"));
    });
    console.log("File reading completed");
}
//#endregion

