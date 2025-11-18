var fs = require("fs");
const myfile = "C:\\delhiofficefiles\\shivangislogs.txt";
var data = '';
var rStream = fs.createReadStream(myfile);
rStream.on("readable", () => {
    while ((chunk = rStream.read()) != null) {
        data += chunk;
    }
});
rStream.on("end", () => {
    // console.log(data.toString());
    iterMap();
});

function iterMap() {
    let arr = data.split(";");
    var map = new Map();
    for (let i = 0; i < arr.length; i++) {
        const element = arr[i].split("=");
        if (element.length > 0)
            map.set(element[0], element[1]);
    }
    // console.table(map);
    let pp = [];
    const itra = map.entries();
    for (let i = itra.next(); i.done !== true; i = itra.next()) {
        pp.push(i.value[0] + " " + i.value[1]);
    }
    // console.table(pp);
    const itrb = map.keys();
    for (let i = itrb.next(); i.done !== true; i = itrb.next()) {
        pp.push(i.value+" "+map.get(i.value));
    }
    console.table(pp);
}

function usingIter() {
    let arr = data.split(";");
    let itr = arr[Symbol.iterator](); //js syntax to generate iters for a collection
    var pp = [];
    for (let i = itr.next(); i.done !== true; i = itr.next()) {
        pp.push(i.value.replace('\'', ' ').trim().split("="));
    }
    console.table(pp);
}
