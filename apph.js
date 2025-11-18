var fs = require("fs");
var zlib = require("zlib");
//Chaining streams
const patha = "C:\\delhiofficefiles\\shivangislogs.txt";
const pathb="C:\\delhiofficefiles\\shivangislogs.txt.gz";
var rs = fs.createReadStream(patha)
    .pipe(zlib.createGzip())
    .pipe(fs.createWriteStream(pathb));
console.log("File zipped successfully!");

