const path = require('path');
const fs = require('fs');
const EventEmitter = require('events');
const os = require('os');

//todo 1
const currentPath = () => {
    console.log({ File: __filename, Dir: __dirname });
};
currentPath();

//todo 2
const fileName = (filePath) => {
    return path.basename(filePath);
};
console.log(fileName('/user/files/report.pdf'));

//todo 3
const createPath = (pathObj) => {
    return path.normalize(path.format(pathObj));
};
console.log(createPath({ dir: "/folder", name: "app", ext: ".js" }));

//todo 4
const getExten = (filePath) => {
    return path.extname(filePath);
};
console.log(getExten('/docs/readme.md'));

//todo 5
const parsePath = (filePath) => {
    const fullParsed = path.parse(filePath);
    return { Name: fullParsed.name, Ext: fullParsed.ext };
};
console.log(parsePath('/home/app/main.js'));

//todo 6
const checkAbsolute = (filePath) => {
    return path.isAbsolute(filePath);
};
console.log(checkAbsolute('/home/user/file.txt'));

//todo 7
const joinSeg = (...seg) => {
    return path.join(...seg);
};
console.log(joinSeg('src', 'components', 'App.js'));

//todo 8
const resolvePath = (relativePath) => {
    return path.resolve(relativePath);
};
console.log(resolvePath ('./index.js'));

//todo 9
const joinPaths = (path1, path2) => {
    return path.join(path1, path2);
};
console.log(joinPaths('/folder1', 'folder2/file.txt'));

//todo 10
const deleteFile = (filePath) => {
    fs.unlink(filePath, (err) => {
    if (err) {
        console.error(err);
    } else {
        console.log('File deleted successfully.');
    }
});
}
// deleteFile('file.txt');

// todo 11
function createFolder(folderName) {
    try {
        if (!fs.existsSync(folderName)) {
            fs.mkdirSync(folderName);
            console.log("Success");
        } else {
            console.log("Folder already exists");
        }
    } catch (err) {
        console.error(err);
    }
}
createFolder("myFolder");
// todo 12
const Emitter = new EventEmitter();
Emitter.on('start', () => {
    console.log('Welcome event triggered!');
});
Emitter.emit('start');
//todo 13
Emitter.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
Emitter.emit('login', 'Ahmed');
// todo 14
    // Ensure file exists for demo purposes
    if (!fs.existsSync("./notes.txt")) {
        fs.writeFileSync("./notes.txt", 'This is a note.');
    }
    
    const content = fs.readFileSync("./notes.txt", 'utf-8');
    console.log(`the file content => "${content}"`);
// todo 15
    fs.writeFile("./async.txt", "Async save", (err) => {
        if (err) {
            console.error(err);
        } else {
            console.log("Async save");
        }
    });
// todo 16
console.log(fs.existsSync("./notes.txt"));
// todo 17
console.log({ Platform: os.platform(), Arch: os.arch() });
