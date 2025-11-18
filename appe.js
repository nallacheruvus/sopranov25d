var fs = require("fs");
const myfile = "C:\\delhiofficefiles\\shivangislogs.txt";
const retLogs=()=> {
    let str = '';
    for (let i = 0; i < 1000; i++) {
        str += "Log(" + i + ")=" + Math.log(i) + ";";
    }
    return str;
}
var wStream = fs.createWriteStream(myfile);
const cont = retLogs();
wStream.write(cont, 'utf8');
wStream.end(() => {
    console.log("Write ops completed!");
});
wStream.on("finish", () => {
    console.log("Writing is almost done!");
});
wStream.on("error", (e) => {
    console.log(e.stack);
});
