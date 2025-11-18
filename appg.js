var fs = require("fs");
//piping streams
var rs = fs.createReadStream("C:\\delhiofficefiles\\shivangislogs.txt");
var ws = fs.createWriteStream("C:\\delhiofficefiles\\shivangibackup.txt");
//duplex op
rs.pipe(ws);
console.log("Program Ended");