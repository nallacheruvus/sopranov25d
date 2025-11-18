var fs = require("fs");
const patha = "C:\\delhiofficefiles\\SopraNovDir25\\";
const arr = ["PDF", "PPT", "XLS", "DOCX", "TXT"];

//#region 
function asyncDirCrea() {
    fs.mkdir(patha + arr[0] + "21", () => {
        console.log("Done");
    });
}
//#endregion

//#region 
function mkdirInside() {
    arr.forEach(n => {
        fs.mkdirSync(patha + n);
    });
}
//#endregion

