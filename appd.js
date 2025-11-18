var fs = require("fs");
const myfile = "C:\\delhiofficefiles\\myfile.txt";
var data = "";
var rStream = fs.createReadStream(myfile);
rStream.setEncoding("utf8");
rStream.on("data", function (chunk) {
    data += chunk;
});
rStream.on("end", () => {
    console.log(data.toString());
});
rStream.on("error", (e) => {
    console.log(e.stack);
});
console.log("Program ended!");